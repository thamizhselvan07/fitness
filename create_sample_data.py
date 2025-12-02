import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'fitness.settings')
django.setup()

from fitness.authentication.models import User
from fitness.members.models import MemberProfile
from fitness.equipment.models import Equipment, EquipmentUsage
from fitness.workout.models import WorkoutPlan
from fitness.routine_requests.models import RoutineChangeRequest
from fitness.notices.models import Notice
from fitness.members.models import Attendance
from datetime import datetime, timedelta

def create_sample_data():
    print("Creating sample data...")
    
    # 1. Create Admin User
    if not User.objects.filter(username='admin').exists():
        admin = User.objects.create_superuser(
            username='admin',
            email='admin@gym.com',
            password='admin123',
            role='admin'
        )
        print("✓ Admin user created")
    
    # 2. Create Sample Members
    members_data = [
        {
            'username': 'john_doe',
            'email': 'john@example.com',
            'first_name': 'John',
            'last_name': 'Doe',
            'age': 25,
            'goal': 'muscle gain',
            'experience': 'beginner',
            'batch': 'Morning 6-8 AM',
            'height': 175,
            'weight': 70
        },
        {
            'username': 'jane_smith',
            'email': 'jane@example.com',
            'first_name': 'Jane',
            'last_name': 'Smith',
            'age': 30,
            'goal': 'weight loss',
            'experience': 'intermediate',
            'batch': 'Evening 6-8 PM',
            'height': 165,
            'weight': 65
        },
        {
            'username': 'mike_wilson',
            'email': 'mike@example.com',
            'first_name': 'Mike',
            'last_name': 'Wilson',
            'age': 35,
            'goal': 'endurance',
            'experience': 'advanced',
            'batch': 'Morning 8-10 AM',
            'height': 180,
            'weight': 80
        }
    ]
    
    created_members = []
    for data in members_data:
        if not User.objects.filter(username=data['username']).exists():
            user = User.objects.create_user(
                username=data['username'],
                email=data['email'],
                password='password123',
                first_name=data['first_name'],
                last_name=data['last_name'],
                role='member'
            )
            
            member = MemberProfile.objects.create(
                user=user,
                age=data['age'],
                goal=data['goal'],
                experience=data['experience'],
                batch=data['batch'],
                membership_months=6,
                height=data['height'],
                weight=data['weight'],
                phone='1234567890',
                membership_end=datetime.now().date() + timedelta(days=180)
            )
            created_members.append(member)
            print(f"✓ Member created: {data['username']}")
    
    # 3. Create Equipment
    equipment_data = [
        {'name': 'Treadmill', 'type': 'cardio', 'quantity': 10},
        {'name': 'Bench Press', 'type': 'strength', 'quantity': 5},
        {'name': 'Dumbbells', 'type': 'free_weights', 'quantity': 20},
        {'name': 'Rowing Machine', 'type': 'cardio', 'quantity': 8},
        {'name': 'Squat Rack', 'type': 'strength', 'quantity': 4},
        {'name': 'Leg Press', 'type': 'strength', 'quantity': 3},
    ]
    
    for eq in equipment_data:
        if not Equipment.objects.filter(name=eq['name']).exists():
            Equipment.objects.create(**eq, description=f"High-quality {eq['name']}")
            print(f"✓ Equipment created: {eq['name']}")
    
    # 4. Create Equipment Usage Data (for ML training)
    usage_data = [
        {'day_of_week': 1, 'batch_size': 50, 'month': 1, 'equipment_load': 75},
        {'day_of_week': 2, 'batch_size': 45, 'month': 1, 'equipment_load': 65},
        {'day_of_week': 3, 'batch_size': 55, 'month': 1, 'equipment_load': 80},
        {'day_of_week': 4, 'batch_size': 40, 'month': 1, 'equipment_load': 60},
        {'day_of_week': 5, 'batch_size': 60, 'month': 1, 'equipment_load': 85},
        {'day_of_week': 6, 'batch_size': 30, 'month': 1, 'equipment_load': 50},
        {'day_of_week': 7, 'batch_size': 25, 'month': 1, 'equipment_load': 40},
        {'day_of_week': 1, 'batch_size': 52, 'month': 2, 'equipment_load': 78},
        {'day_of_week': 2, 'batch_size': 48, 'month': 2, 'equipment_load': 70},
        {'day_of_week': 3, 'batch_size': 58, 'month': 2, 'equipment_load': 82},
        {'day_of_week': 4, 'batch_size': 42, 'month': 2, 'equipment_load': 62},
        {'day_of_week': 5, 'batch_size': 62, 'month': 2, 'equipment_load': 88},
    ]
    
    for usage in usage_data:
        EquipmentUsage.objects.create(**usage)
    print(f"✓ Created {len(usage_data)} equipment usage records")
    
    # 5. Create Attendance Data (for Churn ML training)
    if created_members:
        attendance_data = [
            {'days_attended': 20, 'routine_changes': 1, 'membership_months': 6, 'will_renew': True},
            {'days_attended': 5, 'routine_changes': 5, 'membership_months': 3, 'will_renew': False},
            {'days_attended': 25, 'routine_changes': 0, 'membership_months': 12, 'will_renew': True},
            {'days_attended': 10, 'routine_changes': 3, 'membership_months': 4, 'will_renew': False},
            {'days_attended': 22, 'routine_changes': 1, 'membership_months': 8, 'will_renew': True},
            {'days_attended': 8, 'routine_changes': 4, 'membership_months': 2, 'will_renew': False},
            {'days_attended': 28, 'routine_changes': 0, 'membership_months': 15, 'will_renew': True},
            {'days_attended': 12, 'routine_changes': 2, 'membership_months': 5, 'will_renew': True},
            {'days_attended': 6, 'routine_changes': 6, 'membership_months': 3, 'will_renew': False},
            {'days_attended': 24, 'routine_changes': 1, 'membership_months': 10, 'will_renew': True},
        ]
        
        member = created_members[0]
        for att in attendance_data:
            Attendance.objects.create(member=member, **att)
        print(f"✓ Created {len(attendance_data)} attendance records")
    
    # 6. Create Sample Notices
    notices_data = [
        {
            'title': 'New Year Special Offer',
            'message': 'Get 20% off on 6-month membership. Offer valid till January 31st!'
        },
        {
            'title': 'Maintenance Notice',
            'message': 'The gym will be closed on Sunday for equipment maintenance.'
        },
        {
            'title': 'New Trainer Joined',
            'message': 'Welcome our new certified trainer Sarah Johnson specializing in strength training!'
        }
    ]
    
    for notice in notices_data:
        Notice.objects.create(**notice)
    print(f"✓ Created {len(notices_data)} notices")
    
    # 7. Create Sample Workout Plans
    if created_members:
        for member in created_members:
            plan_text = f"""
PERSONALIZED WORKOUT PLAN FOR {member.user.get_full_name()}
Goal: {member.goal}
Experience: {member.experience}

Day 1: Upper Body
- Bench Press: 3x10
- Pull-ups: 3x8
- Shoulder Press: 3x10

Day 2: Lower Body
- Squats: 4x10
- Deadlifts: 3x8
- Leg Press: 3x12

Day 3: Rest

Day 4: Full Body
- Compound movements
- Circuit training

Day 5: Cardio
- 30 minutes HIIT

Day 6-7: Rest
"""
            WorkoutPlan.objects.create(
                member=member,
                month=datetime.now().date(),
                plan_text=plan_text
            )
        print(f"✓ Created workout plans for {len(created_members)} members")
    
    # 8. Create Sample Routine Requests
    if created_members:
        requests_data = [
            {'text': 'I want to add more chest exercises to my routine'},
            {'text': 'Can we increase the cardio sessions?'},
            {'text': 'I need more focus on arms workout'},
        ]
        
        for i, req in enumerate(requests_data):
            RoutineChangeRequest.objects.create(
                member=created_members[i % len(created_members)],
                text=req['text']
            )
        print(f"✓ Created {len(requests_data)} routine change requests")
    
    print("\n✅ Sample data creation completed!")
    print("\nLogin Credentials:")
    print("Admin: username='admin', password='admin123'")
    print("Member: username='john_doe', password='password123'")

if __name__ == "__main__":
    create_sample_data()