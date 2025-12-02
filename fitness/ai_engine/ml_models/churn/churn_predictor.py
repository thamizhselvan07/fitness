import pickle
import numpy as np
import os

model_path = os.path.join(os.path.dirname(__file__), "churn_model.pkl")

def predict_churn(attendance, routine_changes, membership_months):
    """
    Predict probability that the member will NOT renew membership.
    """
    if not os.path.exists(model_path):
        raise ValueError("Churn model not trained yet.")

    model = pickle.load(open(model_path, "rb"))

    X = np.array([[attendance, routine_changes, membership_months]])
    probability = model.predict_proba(X)[0][1]  # probability of non-renewal
    return float(probability)
