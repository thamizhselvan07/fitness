from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path("admin/", admin.site.urls),

    path("auth/", include("authentication.urls")),
    path("members/", include("members.urls")),
    path("equipment/", include("equipment.urls")),
    path("workout/", include("workout.urls")),
    path("routine/", include("routine_requests.urls")),
    path("notices/", include("notices.urls")),
    path("ai/", include("ai_engine.urls")),  # your ML endpoints
]
