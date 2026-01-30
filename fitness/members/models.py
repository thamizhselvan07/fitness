from django.db import models
from fitness.authentication.models import User

class MemberProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    age = models.IntegerField()
    goal = models.CharField(max_length=100)
    batch = models.CharField(max_length=50)
    membership_months = models.IntegerField()
    created_at = models.DateTimeField(auto_now_add=True)

    # ADD THESE NEW FIELDS
    height = models.FloatField(null=True, blank=True, help_text="Height in cm")
    weight = models.FloatField(null=True, blank=True, help_text="Weight in kg")
    phone = models.CharField(max_length=15, blank=True)
    address = models.TextField(blank=True)
    experience = models.CharField(max_length=20, choices=[
        ('beginner', 'Beginner'),
        ('intermediate', 'Intermediate'),
        ('advanced', 'Advanced')
    ], default='beginner')
    
    # NEW FIELDS FOR AI & DIET
    diseases = models.JSONField(default=list, blank=True, help_text="List of diseases e.g. ['Diabetes', 'PCOS']")
    diet_preference = models.CharField(max_length=20, choices=[
        ('veg', 'Vegetarian'),
        ('non_veg', 'Non-Vegetarian'),
        ('vegan', 'Vegan'),
        ('egg', 'Eggetarian')
    ], default='non_veg')
    physique_image = models.ImageField(upload_to='physique_images/', null=True, blank=True)
    body_type = models.CharField(max_length=50, blank=True, help_text="AI estimated body type")
    
    membership_start = models.DateField(auto_now_add=True)
    membership_end = models.DateField(null=True, blank=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.user.username

    @property
    def membership_months_left(self):
        if self.membership_end:
            from django.utils import timezone
            days_left = (self.membership_end - timezone.now().date()).days
            return max(0, days_left // 30)
        return 0


class Attendance(models.Model):
    member = models.ForeignKey(MemberProfile, on_delete=models.CASCADE, related_name='attendances')
    days_attended = models.IntegerField(default=0)
    routine_changes = models.IntegerField(default=0)
    membership_months = models.IntegerField(default=0)
    will_renew = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Attendance(member={self.member.user.username}, days={self.days_attended})"