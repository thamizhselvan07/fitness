from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from .models import WorkoutPlan
from fitness.members.models import MemberProfile
import json

@csrf_exempt
@require_http_methods(["POST"])
def save_workout_plan(request):
    """Save workout plan for member"""
    try:
        data = json.loads(request.body)

        member = MemberProfile.objects.get(id=data["member_id"])

        WorkoutPlan.objects.create(
            member=member,
            month=data["month"],
            plan_text=data["plan_text"]
        )

        return JsonResponse({"success": True, "message": "Workout plan saved successfully"})
    except MemberProfile.DoesNotExist:
        return JsonResponse({"success": False, "error": "Member not found"}, status=404)
    except KeyError as e:
        return JsonResponse({"success": False, "error": f"Missing field: {str(e)}"}, status=400)
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)}, status=500)


@csrf_exempt
@require_http_methods(["GET"])
def get_member_workout(request, member_id):
    """Get workout plans for a member"""
    try:
        plans = WorkoutPlan.objects.filter(member_id=member_id).order_by('-created_at')
        
        plans_list = []
        for plan in plans:
            plans_list.append({
                "id": plan.id,
                "month": plan.month.strftime("%Y-%m"),
                "plan_text": plan.plan_text,
                "created_at": plan.created_at.strftime("%Y-%m-%d %H:%M")
            })
        
        return JsonResponse({"success": True, "workout_plans": plans_list})
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)}, status=500)


@csrf_exempt
@require_http_methods(["GET"])
def get_latest_workout(request, member_id):
    """Get latest workout plan for a member"""
    try:
        plan = WorkoutPlan.objects.filter(member_id=member_id).order_by('-created_at').first()
        
        if not plan:
            return JsonResponse({"success": False, "error": "No workout plan found"}, status=404)
        
        data = {
            "id": plan.id,
            "month": plan.month.strftime("%Y-%m"),
            "plan_text": plan.plan_text,
            "created_at": plan.created_at.strftime("%Y-%m-%d %H:%M")
        }
        
        return JsonResponse({"success": True, "workout_plan": data})
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)}, status=500)