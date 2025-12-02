from django.contrib import admin
from .models import WorkoutPlan

@admin.register(WorkoutPlan)
class WorkoutPlanAdmin(admin.ModelAdmin):
    list_display = ['member', 'month', 'created_at']
    list_filter = ['month', 'created_at']
    search_fields = ['member__user__username', 'member__user__email']
    readonly_fields = ['created_at']
    
    fieldsets = (
        ('Member Information', {
            'fields': ('member', 'month')
        }),
        ('Workout Plan', {
            'fields': ('plan_text',)
        }),
        ('Timestamps', {
            'fields': ('created_at',)
        }),
    )