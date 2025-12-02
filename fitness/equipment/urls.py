from django.urls import path
from .views import add_equipment, get_all_equipment, log_usage, get_usage_data

urlpatterns = [
    path('add/', add_equipment, name='add_equipment'),
    path('all/', get_all_equipment, name='get_all_equipment'),
    path('usage/log/', log_usage, name='log_usage'),
    path('usage/data/', get_usage_data, name='get_usage_data'),
]