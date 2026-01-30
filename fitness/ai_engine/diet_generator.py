import random
from datetime import timedelta

def generate_diet_plan_logic(member_profile):
    """
    Generates a diet plan based on member's profile (goal, diseases, preference).
    This is a heuristic-based generator.
    """
    goal = member_profile.goal.lower()
    preference = member_profile.diet_preference
    diseases = member_profile.diseases or []
    weight = member_profile.weight or 70
    
    # Simple BMR calc (Mifflin-St Jeor approx)
    bmr = 10 * weight + 6.25 * (member_profile.height or 170) - 5 * member_profile.age + 5
    
    # Adjust for Goal
    if "loss" in goal or "fat" in goal:
        target_calories = int(bmr * 1.2 - 300)
    elif "gain" in goal or "muscle" in goal:
        target_calories = int(bmr * 1.2 + 300)
    else:
        target_calories = int(bmr * 1.2)
        
    # Macros split
    protein_ratio = 0.3
    fat_ratio = 0.25
    carb_ratio = 0.45
    
    # Disease adjustments
    if "Diabetes" in diseases:
        carb_ratio = 0.35
        fat_ratio = 0.35
        
    macros = {
        "calories": target_calories,
        "protein": int((target_calories * protein_ratio) / 4),
        "fats": int((target_calories * fat_ratio) / 9),
        "carbs": int((target_calories * carb_ratio) / 4)
    }
    
    # Sample Meal Data
    sample_meals = get_sample_meals(preference, diseases)
    
    return {
        "macros": macros,
        "meals": sample_meals
    }

def get_sample_meals(preference, diseases):
    # Basic pool of items
    items = {
        "breakfast": [
            {"name": "Oats with Milk", "type": "veg", "cals": 300},
            {"name": "Scrambled Eggs", "type": "non_veg", "cals": 250},
            {"name": "Idli Sambar", "type": "veg", "cals": 200},
        ],
        "lunch": [
            {"name": "Chicken Curry & Rice", "type": "non_veg", "cals": 500},
            {"name": "Dal & Roti", "type": "veg", "cals": 400},
            {"name": "Grilled Fish & Salad", "type": "non_veg", "cals": 450},
        ]
    }
    
    # Filter by preference
    allowed_breakfast = [x for x in items["breakfast"] if check_pref(x, preference)]
    allowed_lunch = [x for x in items["lunch"] if check_pref(x, preference)]
    
    return {
        "breakfast": random.choice(allowed_breakfast) if allowed_breakfast else items["breakfast"][0],
        "lunch": random.choice(allowed_lunch) if allowed_lunch else items["lunch"][0],
        # Add more meals...
    }

def check_pref(item, user_pref):
    if user_pref == "non_veg": return True
    return item["type"] == "veg"
