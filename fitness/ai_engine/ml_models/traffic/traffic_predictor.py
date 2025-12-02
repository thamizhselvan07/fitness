import pickle
import numpy as np
import os

model_path = os.path.join(os.path.dirname(__file__), "traffic_model.pkl")

def predict_traffic(day_of_week, batch_size, month):
    """
    Predict gym equipment load based on day, batch size, month.
    """
    if not os.path.exists(model_path):
        raise ValueError("Traffic model not trained yet.")

    model = pickle.load(open(model_path, "rb"))
    X = np.array([[day_of_week, batch_size, month]])
    return float(model.predict(X)[0])
