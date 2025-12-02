from django.urls import path
from .views import add_equipment, log_usage

urlpatterns = [
    path("add/", add_equipment),
    path("usage/log/", log_usage),
]
