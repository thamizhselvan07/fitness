from django.urls import path
from .views import (
    create_member, 
    get_all_members, 
    get_member_detail, 
    update_member, 
    delete_member
)

urlpatterns = [
    path('create/', create_member, name='create_member'),
    path('all/', get_all_members, name='get_all_members'),
    path('<int:member_id>/', get_member_detail, name='get_member_detail'),
    path('update/<int:member_id>/', update_member, name='update_member'),
    path('delete/<int:member_id>/', delete_member, name='delete_member'),
]