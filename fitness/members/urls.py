from django.urls import path
from .views import create_member

urlpatterns = [
    path("create/", create_member),
]
