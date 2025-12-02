from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path("admin/", admin.site.urls),

    path("auth/", include("fitness.authentication.urls")),
    path("members/", include("fitness.members.urls")),
    path("equipment/", include("fitness.equipment.urls")),
    path("workout/", include("fitness.workout.urls")),
    path("routine/", include("fitness.routine_requests.urls")),
    path("notices/", include("fitness.notices.urls")),
    path("ai/", include("fitness.ai_engine.urls")),  # your ML endpoints
]
