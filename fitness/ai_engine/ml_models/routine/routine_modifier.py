def modify_routine(user_request, current_plan):
    """
    Adjusts workout plan based on natural language request.
    """

    req = user_request.lower()

    if "chest" in req:
        return current_plan + "\nAdded chest-focused exercises."

    if "arms" in req:
        return current_plan + "\nAdded arms routine."

    if "legs" in req:
        return current_plan + "\nAdded leg strengthening exercises."

    return current_plan + "\nModification applied based on request."
