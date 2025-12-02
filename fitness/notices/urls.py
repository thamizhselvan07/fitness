from django.urls import path
from .views import create_notice, get_notices

urlpatterns = [
    path("create/", create_notice),
    path("all/", get_notices),
]
