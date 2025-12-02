from django.urls import path
from .views import save_workout_plan

urlpatterns = [
    path("save/", save_workout_plan),
]
