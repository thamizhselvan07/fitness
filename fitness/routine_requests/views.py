from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import RoutineChangeRequest
from members.models import MemberProfile
import json

@csrf_exempt
def create_request(request):
    data = json.loads(request.body)

    member = MemberProfile.objects.get(id=data["member_id"])

    RoutineChangeRequest.objects.create(
        member=member,
        text=data["text"]
    )

    return JsonResponse({"success": True})
