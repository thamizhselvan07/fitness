from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import WorkoutPlan
from members.models import MemberProfile
import json

@csrf_exempt
def save_workout_plan(request):
    data = json.loads(request.body)

    member = MemberProfile.objects.get(id=data["member_id"])

    WorkoutPlan.objects.create(
        member=member,
        month=data["month"],
        plan_text=data["plan_text"]
    )

    return JsonResponse({"success": True})
