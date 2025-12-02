from django.db import models

class Equipment(models.Model):
    name = models.CharField(max_length=100)
    quantity = models.IntegerField()
    type = models.CharField(max_length=100)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class EquipmentUsage(models.Model):
    day_of_week = models.IntegerField()
    batch_size = models.IntegerField()
    month = models.IntegerField()
    equipment_load = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)
