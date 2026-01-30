from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
import json
import os
from .models import DietPlan, Meal, MealLog
from fitness.members.models import MemberProfile
from fitness.ai_engine.diet_generator import generate_diet_plan_logic
from fitness.ai_engine.food_recognizer import recognize_food_logic

@csrf_exempt
@require_http_methods(["POST"])
def generate_diet_plan(request):
    try:
        data = json.loads(request.body)
        username = data.get('username')
        
        member = MemberProfile.objects.get(user__username=username)
        
        # Call AI Logic
        plan_data = generate_diet_plan_logic(member)
        
        # Save to DB (Simplified for now)
        diet_plan = DietPlan.objects.create(
            member=member,
            start_date=data.get('start_date', '2024-01-01'),
            goal=member.goal,
            daily_calories=plan_data['macros']['calories'],
            protein_target=plan_data['macros']['protein'],
            carbs_target=plan_data['macros']['carbs'],
            fats_target=plan_data['macros']['fats']
        )
        
        # Create Sample Meals
        for m_type, m_data in plan_data['meals'].items():
            Meal.objects.create(
                diet_plan=diet_plan,
                meal_type=m_type,
                name=m_data['name'],
                calories=m_data['cals'],
                protein=0, carbs=0, fats=0 # placeholders
            )
            
        return JsonResponse({"message": "Plan generated", "id": diet_plan.id, "data": plan_data})
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=400)

@require_http_methods(["GET"])
def get_current_diet(request):
    username = request.GET.get('username')
    try:
        member = MemberProfile.objects.get(user__username=username)
        plan = DietPlan.objects.filter(member=member, is_active=True).last()
        if not plan:
            return JsonResponse({"message": "No active plan"}, status=404)
        
        meals = list(plan.meals.values())
        return JsonResponse({
            "plan": {
                "goal": plan.goal,
                "calories": plan.daily_calories,
                "macros": {
                    "p": plan.protein_target,
                    "c": plan.carbs_target,
                    "f": plan.fats_target
                }
            },
            "meals": meals
        })
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=400)

@csrf_exempt
@require_http_methods(["POST"])
def log_meal(request):
    try:
        username = request.POST.get('username')
        image = request.FILES.get('image')
        
        # Mock saving image
        # In real world, save 'image' to media/meal_logs
        
        # AI Recognition
        analysis = recognize_food_logic("path/to/img")
        
        member = MemberProfile.objects.get(user__username=username)
        log = MealLog.objects.create(
            member=member,
            meal_type="lunch", # simplified
            predicted_item=analysis['item'],
            estimated_calories=analysis['calories'],
            confidence_score=analysis['confidence']
        )
        
        return JsonResponse({"message": "Meal logged", "analysis": analysis})
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=400)
