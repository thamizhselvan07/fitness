from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from .models import RoutineChangeRequest
from fitness.members.models import MemberProfile
import json

@csrf_exempt
@require_http_methods(["POST"])
def create_request(request):
    """Create routine change request"""
    try:
        data = json.loads(request.body)

        member = MemberProfile.objects.get(id=data["member_id"])

        r = RoutineChangeRequest.objects.create(
            member=member,
            text=data["text"]
        )

        return JsonResponse({"success": True, "message": "Request created successfully", "id": r.id})
    except MemberProfile.DoesNotExist:
        return JsonResponse({"success": False, "error": "Member not found"}, status=404)
    except KeyError as e:
        return JsonResponse({"success": False, "error": f"Missing field: {str(e)}"}, status=400)
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)}, status=500)


@csrf_exempt
@require_http_methods(["GET"])
def get_all_requests(request):
    """Get all routine change requests"""
    try:
        requests = RoutineChangeRequest.objects.all().select_related('member__user').order_by('-created_at')
        
        requests_list = []
        for req in requests:
            requests_list.append({
                "id": req.id,
                "member_name": req.member.user.username,
                "member_id": req.member.id,
                "text": req.text,
                "solved": req.solved,
                "reply": req.reply,
                "created_at": req.created_at.strftime("%Y-%m-%d %H:%M")
            })
        
        return JsonResponse({"success": True, "requests": requests_list})
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)}, status=500)


@csrf_exempt
@require_http_methods(["PUT"])
def resolve_request(request, request_id):
    """Resolve routine change request"""
    try:
        routine_request = RoutineChangeRequest.objects.get(id=request_id)
        data = json.loads(request.body)
        
        routine_request.solved = True
        routine_request.reply = data.get("reply", "Request processed")
        routine_request.save()
        
        return JsonResponse({"success": True, "message": "Request resolved successfully"})
    except RoutineChangeRequest.DoesNotExist:
        return JsonResponse({"success": False, "error": "Request not found"}, status=404)
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)}, status=500)