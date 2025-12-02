from django.db import models
from fitness.members.models import MemberProfile

class RoutineChangeRequest(models.Model):
    member = models.ForeignKey(MemberProfile, on_delete=models.CASCADE)
    text = models.TextField()
    solved = models.BooleanField(default=False)
    reply = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
