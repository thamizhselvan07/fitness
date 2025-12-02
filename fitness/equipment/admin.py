from django.contrib import admin
from .models import Equipment, EquipmentUsage

@admin.register(Equipment)
class EquipmentAdmin(admin.ModelAdmin):
    list_display = ['name', 'type', 'quantity', 'created_at']
    list_filter = ['type']
    search_fields = ['name', 'description']
    ordering = ['name']


@admin.register(EquipmentUsage)
class EquipmentUsageAdmin(admin.ModelAdmin):
    list_display = ['day_of_week', 'batch_size', 'month', 'equipment_load', 'created_at']
    list_filter = ['day_of_week', 'month']
    ordering = ['-created_at']
    
    def get_readonly_fields(self, request, obj=None):
        if obj:  # Editing existing object
            return ['day_of_week', 'batch_size', 'month', 'equipment_load', 'created_at']
        return ['created_at']