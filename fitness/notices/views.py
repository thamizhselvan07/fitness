from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Notice
import json

@csrf_exempt
def create_notice(request):
    data = json.loads(request.body)

    Notice.objects.create(
        title=data["title"],
        message=data["message"]
    )

    return JsonResponse({"success": True})

def get_notices(request):
    notices = list(Notice.objects.all().values())
    return JsonResponse({"notices": notices})
