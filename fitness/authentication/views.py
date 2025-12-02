from django.contrib.auth import authenticate, login, logout
from django.http import JsonResponse
from django.views.decorators.csrf import ensure_csrf_cookie
import json

@ensure_csrf_cookie
def csrf_token(request):
    return JsonResponse({"message": "CSRF token set"})

def login_view(request):
    if request.method != "POST":
        return JsonResponse({"error": "POST required"}, status=400)

    data = json.loads(request.body)
    user = authenticate(
        request,
        username=data.get("username"),
        password=data.get("password")
    )

    if user:
        login(request, user)
        return JsonResponse({"success": True, "role": user.role})

    return JsonResponse({"error": "Invalid credentials"}, status=400)

def logout_view(request):
    logout(request)
    return JsonResponse({"success": True})
