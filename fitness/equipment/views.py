from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from .models import Equipment, EquipmentUsage
import json

@csrf_exempt
@require_http_methods(["POST"])
def add_equipment(request):
    """Add new equipment"""
    try:
        data = json.loads(request.body)

        Equipment.objects.create(
            name=data["name"],
            quantity=data["quantity"],
            type=data["type"],
            description=data.get("description", "")
        )

        return JsonResponse({"success": True, "message": "Equipment added successfully"})
    except KeyError as e:
        return JsonResponse({"success": False, "error": f"Missing field: {str(e)}"}, status=400)
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)}, status=500)


@csrf_exempt
@require_http_methods(["GET"])
def get_all_equipment(request):
    """Get all equipment"""
    try:
        equipment_list = list(Equipment.objects.all().values())
        return JsonResponse({"success": True, "equipment": equipment_list})
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)}, status=500)


@csrf_exempt
@require_http_methods(["POST"])
def log_usage(request):
    """Log equipment usage for ML training"""
    try:
        data = json.loads(request.body)

        EquipmentUsage.objects.create(
            day_of_week=data["day_of_week"],
            batch_size=data["batch_size"],
            month=data["month"],
            equipment_load=data["equipment_load"]
        )

        return JsonResponse({"success": True, "message": "Usage logged successfully"})
    except KeyError as e:
        return JsonResponse({"success": False, "error": f"Missing field: {str(e)}"}, status=400)
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)}, status=500)


@csrf_exempt
@require_http_methods(["GET"])
def get_usage_data(request):
    """Get all usage data"""
    try:
        usage_data = list(EquipmentUsage.objects.all().values())
        return JsonResponse({"success": True, "usage_data": usage_data, "count": len(usage_data)})
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)}, status=500)