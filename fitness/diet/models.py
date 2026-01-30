from django.db import models
from fitness.members.models import MemberProfile

class DietPlan(models.Model):
    member = models.ForeignKey(MemberProfile, on_delete=models.CASCADE, related_name='diet_plans')
    created_at = models.DateTimeField(auto_now_add=True)
    start_date = models.DateField()
    end_date = models.DateField(null=True, blank=True)
    goal = models.CharField(max_length=50)  # e.g., 'weight_loss', 'muscle_gain'
    daily_calories = models.IntegerField()
    protein_target = models.IntegerField()
    carbs_target = models.IntegerField()
    fats_target = models.IntegerField()
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"Diet Plan for {self.member.user.username} ({self.start_date})"

class Meal(models.Model):
    MEAL_TYPES = (
        ('breakfast', 'Breakfast'),
        ('lunch', 'Lunch'),
        ('snack_1', 'Morning Snack'),
        ('snack_2', 'Evening Snack'),
        ('dinner', 'Dinner'),
    )
    diet_plan = models.ForeignKey(DietPlan, on_delete=models.CASCADE, related_name='meals')
    meal_type = models.CharField(max_length=20, choices=MEAL_TYPES)
    name = models.CharField(max_length=100)
    calories = models.IntegerField()
    protein = models.FloatField()
    carbs = models.FloatField()
    fats = models.FloatField()
    description = models.TextField(blank=True)
    
    # Store food items as JSON to avoid complex M2M for now (e.g. [{"item": "Oats", "qty": "50g"}])
    food_items = models.JSONField(default=list) 

    def __str__(self):
        return f"{self.get_meal_type_display()} - {self.name}"

class MealLog(models.Model):
    member = models.ForeignKey(MemberProfile, on_delete=models.CASCADE, related_name='meal_logs')
    logged_at = models.DateTimeField(auto_now_add=True)
    meal_type = models.CharField(max_length=20, choices=Meal.MEAL_TYPES)
    image = models.ImageField(upload_to='meal_logs/', null=True, blank=True)
    
    # AI Analysis results
    predicted_item = models.CharField(max_length=100, blank=True)
    estimated_calories = models.IntegerField(null=True, blank=True)
    confidence_score = models.FloatField(null=True, blank=True)
    
    # User verification
    is_verified = models.BooleanField(default=False)    
    
    def __str__(self):
        return f"Log by {self.member.user.username} at {self.logged_at}"
