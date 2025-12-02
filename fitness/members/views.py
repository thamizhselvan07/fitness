from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from authentication.models import User
from .models import MemberProfile
import json

@csrf_exempt
def create_member(request):
    data = json.loads(request.body)

    user = User.objects.create_user(
        username=data["username"],
        password=data["password"],
        role="member",
    )

    MemberProfile.objects.create(
        user=user,
        age=data["age"],
        goal=data["goal"],
        batch=data["batch"],
        membership_months=data["membership_months"]
    )

    return JsonResponse({"success": True})
