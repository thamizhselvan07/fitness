from django.urls import path
from .views import save_workout_plan, get_member_workout, get_latest_workout

urlpatterns = [
    path('save/', save_workout_plan, name='save_workout_plan'),
    path('member/<int:member_id>/', get_member_workout, name='get_member_workout'),
    path('latest/<int:member_id>/', get_latest_workout, name='get_latest_workout'),
]