from django.urls import path
from .views import create_notice, get_notices, delete_notice

urlpatterns = [
    path('create/', create_notice, name='create_notice'),
    path('all/', get_notices, name='get_notices'),
    path('delete/<int:notice_id>/', delete_notice, name='delete_notice'),
]