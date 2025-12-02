from django.db import models
from fitness.members.models import MemberProfile

class WorkoutPlan(models.Model):
    member = models.ForeignKey(MemberProfile, on_delete=models.CASCADE)
    month = models.DateField()
    plan_text = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
