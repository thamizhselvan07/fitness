from django.db import models
from authentication.models import User

class MemberProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    age = models.IntegerField()
    goal = models.CharField(max_length=100)
    batch = models.CharField(max_length=50)
    membership_months = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.user.username
