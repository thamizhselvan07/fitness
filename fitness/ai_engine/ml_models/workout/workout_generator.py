def generate_workout_plan(goal, experience, traffic_level):
    """
    Rule-based workout generator. Avoids busy equipment using traffic level.
    """

    if goal == "muscle gain":
        plan = (
            "Day 1: Chest\n"
            "Day 2: Back\n"
            "Day 3: Legs\n"
            "Day 4: Arms\n"
            "Day 5: Shoulders\n"
        )

    elif goal == "weight loss":
        plan = (
            "Day 1: HIIT\n"
            "Day 2: Full Body\n"
            "Day 3: Cardio\n"
            "Day 4: Abs + Cycling\n"
        )

    else:
        plan = (
            "General Fitness Plan:\n"
            "Day 1: Upper Body\n"
            "Day 2: Lower Body\n"
            "Day 3: Cardio\n"
        )

    if traffic_level > 70:
        plan += "\nNOTE: Equipment crowded. Use dumbbells instead of machines."

    return plan
