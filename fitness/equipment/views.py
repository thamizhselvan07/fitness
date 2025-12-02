from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Equipment, EquipmentUsage
import json

@csrf_exempt
def add_equipment(request):
    data = json.loads(request.body)

    Equipment.objects.create(
        name=data["name"],
        quantity=data["quantity"],
        type=data["type"],
        description=data.get("description", "")
    )

    return JsonResponse({"success": True})


@csrf_exempt
def log_usage(request):
    data = json.loads(request.body)

    EquipmentUsage.objects.create(
        day_of_week=data["day_of_week"],
        batch_size=data["batch_size"],
        month=data["month"],
        equipment_load=data["equipment_load"]
    )

    return JsonResponse({"success": True})
