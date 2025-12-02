from django.contrib import admin
from .models import MemberProfile

@admin.register(MemberProfile)
class MemberProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'age', 'goal', 'batch', 'experience', 'is_active', 'membership_months_left', 'created_at']
    list_filter = ['goal', 'experience', 'is_active', 'batch']
    search_fields = ['user__username', 'user__email', 'user__first_name', 'user__last_name']
    readonly_fields = ['created_at', 'membership_start']
    
    fieldsets = (
        ('User Information', {
            'fields': ('user', 'phone', 'address')
        }),
        ('Physical Information', {
            'fields': ('age', 'height', 'weight')
        }),
        ('Fitness Information', {
            'fields': ('goal', 'experience', 'batch')
        }),
        ('Membership Information', {
            'fields': ('membership_months', 'membership_start', 'membership_end', 'is_active')
        }),
        ('Timestamps', {
            'fields': ('created_at',)
        }),
    )