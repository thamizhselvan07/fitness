from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
import sys
import os
import json

# Add ml_models to path
ml_models_path = os.path.join(os.path.dirname(__file__), 'ml_models')
sys.path.insert(0, ml_models_path)

from fitness.equipment.models import EquipmentUsage
from fitness.members.models import Attendance, MemberProfile
from traffic.traffic_predictor import predict_traffic
from traffic.train_traffic_model import train_traffic_model_from_db
from churn.churn_predictor import predict_churn
from churn.train_churn_model import train_churn_model_from_db
from workout.workout_generator import generate_workout_plan


@require_http_methods(["GET"])
def ai_status(request):
    """Get status of all ML models"""
    try:
        traffic_model_path = os.path.join(ml_models_path, 'traffic', 'traffic_model.pkl')
        churn_model_path = os.path.join(ml_models_path, 'churn', 'churn_model.pkl')
        
        status = {
            'traffic_model_trained': os.path.exists(traffic_model_path),
            'churn_model_trained': os.path.exists(churn_model_path),
        }
        
        return JsonResponse({'status': status})
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=400)


@require_http_methods(["GET"])
def train_traffic(request):
    """Train traffic prediction model"""
    try:
        # Check if we have enough data
        equipment_usage_count = EquipmentUsage.objects.count()
        if equipment_usage_count < 10:
            return JsonResponse({
                'error': f'Not enough training data. Have {equipment_usage_count}, need 10'
            }, status=400)
        
        result = train_traffic_model_from_db()
        return JsonResponse({'message': result})
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=400)


@require_http_methods(["GET"])
def predict_traffic_view(request):
    """Predict traffic for given parameters"""
    try:
        # Get parameters from query string
        day_of_week = int(request.GET.get('day', 1))
        batch_size = int(request.GET.get('batch', 50))
        month = int(request.GET.get('month', 1))
        
        # Validate ranges
        if not (1 <= day_of_week <= 7):
            return JsonResponse({'error': 'Day of week must be 1-7'}, status=400)
        if not (1 <= month <= 12):
            return JsonResponse({'error': 'Month must be 1-12'}, status=400)
        if batch_size <= 0:
            return JsonResponse({'error': 'Batch size must be positive'}, status=400)
        
        # Make prediction
        prediction_value = predict_traffic(day_of_week, batch_size, month)
        
        return JsonResponse({
            'prediction': float(prediction_value),
            'parameters': {
                'day_of_week': day_of_week,
                'batch_size': batch_size,
                'month': month
            }
        })
    except ValueError as e:
        return JsonResponse({'error': str(e)}, status=400)
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)


@require_http_methods(["GET"])
def train_churn(request):
    """Train churn prediction model"""
    try:
        # Check if we have enough data
        attendance_count = Attendance.objects.count()
        if attendance_count < 10:
            return JsonResponse({
                'error': f'Not enough training data. Have {attendance_count}, need 10'
            }, status=400)
        
        result = train_churn_model_from_db()
        return JsonResponse({'message': result})
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=400)


@require_http_methods(["GET"])
def predict_churn_view(request):
    """Predict churn for a member"""
    try:
        # Get parameters from query string
        attendance = int(request.GET.get('attendance', 0))
        routine = int(request.GET.get('routine', 0))
        months = int(request.GET.get('months', 0))
        
        # Make prediction
        prediction_value = predict_churn(attendance, routine, months)
        
        return JsonResponse({
            'prediction': float(prediction_value),
            'parameters': {
                'attendance': attendance,
                'routine_changes': routine,
                'membership_months': months
            }
        })
    except ValueError as e:
        return JsonResponse({'error': str(e)}, status=400)
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)


@require_http_methods(["POST"])
def generate_workout_view(request):
    """Generate workout plan based on member details"""
    try:
        data = json.loads(request.body)
        
        goal = data.get('goal', 'general fitness')
        experience = data.get('experience', 'beginner')
        traffic_level = int(data.get('traffic_level', 50))
        
        workout = generate_workout_plan(goal, experience, traffic_level)
        
        return JsonResponse({
            'workout': workout,
            'parameters': {
                'goal': goal,
                'experience': experience,
                'traffic_level': traffic_level
            }
        })
    except json.JSONDecodeError:
        return JsonResponse({'error': 'Invalid JSON'}, status=400)
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

@csrf_exempt
@require_http_methods(["POST"])
def analyze_physique_view(request):
    """Analyze physique image"""
    try:
        # In a real app, handle request.FILES['image']
        # image = request.FILES.get('image')
        
        from .physique_analyzer import analyze_physique_logic
        result = analyze_physique_logic("dummy_path")
        
        return JsonResponse({'analysis': result})
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)
