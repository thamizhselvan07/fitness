from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from .models import Notice
import json

@csrf_exempt
@require_http_methods(["POST"])
def create_notice(request):
    """Create new notice"""
    try:
        data = json.loads(request.body)

        Notice.objects.create(
            title=data["title"],
            message=data["message"]
        )

        return JsonResponse({"success": True, "message": "Notice created successfully"})
    except KeyError as e:
        return JsonResponse({"success": False, "error": f"Missing field: {str(e)}"}, status=400)
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)}, status=500)


@csrf_exempt
@require_http_methods(["GET"])
def get_notices(request):
    """Get all notices"""
    try:
        notices = Notice.objects.all().order_by('-created_at')
        
        notices_list = []
        for notice in notices:
            notices_list.append({
                "id": notice.id,
                "title": notice.title,
                "message": notice.message,
                "created_at": notice.created_at.strftime("%Y-%m-%d %H:%M")
            })
        
        return JsonResponse({"success": True, "notices": notices_list})
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)}, status=500)


@csrf_exempt
@require_http_methods(["DELETE"])
def delete_notice(request, notice_id):
    """Delete notice"""
    try:
        notice = Notice.objects.get(id=notice_id)
        notice.delete()
        
        return JsonResponse({"success": True, "message": "Notice deleted successfully"})
    except Notice.DoesNotExist:
        return JsonResponse({"success": False, "error": "Notice not found"}, status=404)
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)}, status=500)