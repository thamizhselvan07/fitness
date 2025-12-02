from django.contrib import admin
from .models import RoutineChangeRequest

@admin.register(RoutineChangeRequest)
class RoutineChangeRequestAdmin(admin.ModelAdmin):
    list_display = ['member', 'text_preview', 'solved', 'created_at']
    list_filter = ['solved', 'created_at']
    search_fields = ['member__user__username', 'text']
    readonly_fields = ['created_at']
    
    fieldsets = (
        ('Request Information', {
            'fields': ('member', 'text')
        }),
        ('Status', {
            'fields': ('solved', 'reply')
        }),
        ('Timestamps', {
            'fields': ('created_at',)
        }),
    )
    
    def text_preview(self, obj):
        return obj.text[:50] + "..." if len(obj.text) > 50 else obj.text
    text_preview.short_description = "Request Text"
