from fitness.members.models import Attendance
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
import pandas as pd
import pickle
import os

def train_churn_model_from_db():
    """
    Train ML model using attendance and membership data stored in DB.
    """
    qs = Attendance.objects.all().values(
        "days_attended", "routine_changes", "membership_months", "will_renew"
    )

    if qs.count() < 10:
        raise ValueError("Not enough attendance data to train churn model.")

    df = pd.DataFrame(qs)

    X = df[["days_attended", "routine_changes", "membership_months"]]
    y = df["will_renew"]

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

    model = RandomForestClassifier()
    model.fit(X_train, y_train)

    model_path = os.path.join(os.path.dirname(__file__), "churn_model.pkl")

    with open(model_path, "wb") as f:
        pickle.dump(model, f)

    return "Churn model trained from database successfully!"
