from fitness.equipment.models import EquipmentUsage
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
import pandas as pd
import pickle
import os

def train_traffic_model_from_db():
    """
    Train RandomForest model using dynamic real data from DB.
    """
    qs = EquipmentUsage.objects.all().values(
        "day_of_week", "batch_size", "month", "equipment_load"
    )

    if qs.count() < 10:
        raise ValueError("Not enough equipment usage data to train the model.")

    df = pd.DataFrame(qs)

    X = df[["day_of_week", "batch_size", "month"]]
    y = df["equipment_load"]

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

    model = RandomForestRegressor()
    model.fit(X_train, y_train)

    # Save model
    model_path = os.path.join(os.path.dirname(__file__), "traffic_model.pkl")
    with open(model_path, "wb") as f:
        pickle.dump(model, f)

    return "Traffic model trained from database successfully!"
