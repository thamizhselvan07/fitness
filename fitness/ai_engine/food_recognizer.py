import random

def recognize_food_logic(image_path):
    """
    Simulates AI food recognition.
    """
    # Mock data
    possible_foods = [
        {"name": "Grilled Chicken Salad", "cals": 350, "p": 30, "c": 10, "f": 15},
        {"name": "Oatmeal with Berries", "cals": 280, "p": 10, "c": 45, "f": 6},
        {"name": "Rice and Dal", "cals": 400, "p": 12, "c": 60, "f": 8},
    ]
    
    detected = random.choice(possible_foods)
    
    return {
        "item": detected["name"],
        "calories": detected["cals"],
        "macros": {"protein": detected["p"], "carbs": detected["c"], "fats": detected["f"]},
        "confidence": round(random.uniform(0.75, 0.98), 2)
    }
