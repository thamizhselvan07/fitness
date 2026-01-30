from django.urls import path
from . import views

urlpatterns = [
    path("generate/", views.generate_diet_plan, name="generate_diet"),
    path("current/", views.get_current_diet, name="get_current_diet"),
    path("log/", views.log_meal, name="log_meal"),
]
