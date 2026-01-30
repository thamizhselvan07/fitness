# AI engine endpoints
from django.urls import path
from . import views

urlpatterns = [
    # Status
    path('status/', views.ai_status, name='ai_status'),
    
    # Traffic Prediction
    path('train/traffic/', views.train_traffic, name='train_traffic'),
    path('predict/traffic/', views.predict_traffic_view, name='predict_traffic'),
    
    # Churn Prediction
    path('train/churn/', views.train_churn, name='train_churn'),
    path('predict/churn/', views.predict_churn_view, name='predict_churn'),
    
    # Workout Generation
    path('generate/workout/', views.generate_workout_view, name='generate_workout'),
    
    # Physique Analysis
    path('analyze/physique/', views.analyze_physique_view, name='analyze_physique'),
]

