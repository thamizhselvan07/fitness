from django.urls import path
from .views import csrf_token, login_view, logout_view

urlpatterns = [
    path("csrf/", csrf_token),
    path("login/", login_view),
    path("logout/", logout_view),
]
