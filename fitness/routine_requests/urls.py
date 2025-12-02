from django.urls import path
from .views import create_request, get_all_requests, resolve_request

urlpatterns = [
    path('create/', create_request, name='create_request'),
    path('all/', get_all_requests, name='get_all_requests'),
    path('resolve/<int:request_id>/', resolve_request, name='resolve_request'),
]