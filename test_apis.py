import os
import django
import json
from django.test import Client

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'fitness.settings')
django.setup()

client = Client()
HOST_KW = {'HTTP_HOST': '127.0.0.1'}

def pretty(resp):
	try:
		return json.loads(resp.content.decode())
	except Exception:
		return resp.content.decode()

def run_tests():
	results = []

	# Auth - login with known admin credentials
	r = client.post('/auth/login/', json.dumps({'username':'admin','password':'admin123'}), content_type='application/json', **HOST_KW)
	results.append(('auth.login', r.status_code, pretty(r)))

	# Members - list
	r = client.get('/members/all/', **HOST_KW)
	results.append(('members.list', r.status_code, pretty(r)))

	# Equipment - list
	r = client.get('/equipment/all/', **HOST_KW)
	results.append(('equipment.list', r.status_code, pretty(r)))

	# Usage - get
	r = client.get('/equipment/usage/data/', **HOST_KW)
	results.append(('equipment.usage', r.status_code, pretty(r)))

	# Notices - list
	r = client.get('/notices/all/', **HOST_KW)
	results.append(('notices.list', r.status_code, pretty(r)))

	# Routine requests - list
	r = client.get('/routine/all/', **HOST_KW)
	results.append(('routine.list', r.status_code, pretty(r)))

	# Workouts - member list
	# pick a member id if present
	members_data = None
	try:
		members_data = results[1][2]['members']
	except Exception:
		members_data = []

	if members_data:
		member_id = members_data[0]['id']
		r = client.get(f'/workout/member/{member_id}/', **HOST_KW)
		results.append(('workout.member', r.status_code, pretty(r)))
		r = client.get(f'/workout/latest/{member_id}/', **HOST_KW)
		results.append(('workout.latest', r.status_code, pretty(r)))
	else:
		results.append(('workout.member', 'skipped', {}))
		results.append(('workout.latest', 'skipped', {}))

	# Additional POST/PUT/DELETE tests
	# Create a new member
	new_member_payload = {
		'username': 'temp_user',
		'password': 'password123',
		'email': 'temp@example.com',
		'first_name': 'Temp',
		'last_name': 'User',
		'age': 28,
		'goal': 'flexibility',
		'batch': 'Evening 7-8 PM',
		'membership_months': 3
	}
	r = client.post('/members/create/', json.dumps(new_member_payload), content_type='application/json', **HOST_KW)
	results.append(('members.create', r.status_code, pretty(r)))

	# Verify member created; fetch all members and find the new username
	r = client.get('/members/all/', **HOST_KW)
	results.append(('members.list-after-create', r.status_code, pretty(r)))
	created_member_id = None
	try:
		for m in r.json().get('members', []):
			if m['username'] == 'temp_user':
				created_member_id = m['id']
				break
	except Exception:
		created_member_id = None

	# Create a new equipment
	r = client.post('/equipment/add/', json.dumps({'name': 'Kettlebell', 'quantity': 15, 'type': 'free_weights'}), content_type='application/json', **HOST_KW)
	results.append(('equipment.add', r.status_code, pretty(r)))

	# Log new equipment usage
	r = client.post('/equipment/usage/log/', json.dumps({'day_of_week': 1, 'batch_size': 20, 'month': 3, 'equipment_load': 42}), content_type='application/json', **HOST_KW)
	results.append(('equipment.log', r.status_code, pretty(r)))

	# Save a workout plan for created member if we have an id
	if created_member_id:
		plan_payload = {
			'member_id': created_member_id,
			'month': '2025-12-01',
			'plan_text': 'Sample plan'
		}
		r = client.post('/workout/save/', json.dumps(plan_payload), content_type='application/json', **HOST_KW)
		results.append(('workout.save', r.status_code, pretty(r)))

	# Create a routine request for the created member
	routine_id = None
	if created_member_id:
		r = client.post('/routine/create/', json.dumps({'member_id': created_member_id, 'text': 'Need personalized plan'}), content_type='application/json', **HOST_KW)
		results.append(('routine.create', r.status_code, pretty(r)))
		try:
			routine_id = r.json().get('id') or None
		except Exception:
			routine_id = None

	# Create a notice and then delete it
	r = client.post('/notices/create/', json.dumps({'title': 'Temp Notice', 'message': 'Temp'}), content_type='application/json', **HOST_KW)
	results.append(('notices.create', r.status_code, pretty(r)))
	# get newest notice id
	r = client.get('/notices/all/', **HOST_KW)
	notice_id = None
	try:
		if r.json().get('notices'):
			notice_id = r.json()['notices'][0]['id']
	except Exception:
		notice_id = None

	if notice_id:
		r = client.delete(f'/notices/delete/{notice_id}/', **HOST_KW)
		results.append(('notices.delete', r.status_code, pretty(r)))

	# If a routine id was created, resolve it
	if routine_id:
		r = client.put(f'/routine/resolve/{routine_id}/', json.dumps({'reply': 'Done'}), content_type='application/json', **HOST_KW)
		results.append(('routine.resolve', r.status_code, pretty(r)))

	# Print results
	ok = True
	for name, code, content in results:
		print(f"{name}: status={code}")
		print(json.dumps(content, indent=2))
		if code not in (200, 201, 204):
			ok = False

	return 0 if ok else 1

if __name__ == '__main__':
	exit(run_tests())
