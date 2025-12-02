from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods
from fitness.authentication.models import User
from .models import MemberProfile
import json
from django.db import IntegrityError

@csrf_exempt
@require_http_methods(["POST"])
def create_member(request):
    """Create a new member"""
    try:
        data = json.loads(request.body)

        # Check if user already exists
        if User.objects.filter(username=data["username"]).exists():
            return JsonResponse({"success": False, "error": "Username already exists"}, status=400)

        user = User.objects.create_user(
            username=data["username"],
            password=data["password"],
            email=data.get("email", ""),
            first_name=data.get("first_name", ""),
            last_name=data.get("last_name", ""),
            role="member",
        )

        from datetime import datetime, timedelta
        membership_end = datetime.now().date() + timedelta(days=30 * int(data.get("membership_months", 1)))

        MemberProfile.objects.create(
            user=user,
            age=data["age"],
            goal=data["goal"],
            batch=data["batch"],
            membership_months=data["membership_months"],
            height=data.get("height"),
            weight=data.get("weight"),
            phone=data.get("phone", ""),
            address=data.get("address", ""),
            experience=data.get("experience", "beginner"),
            membership_end=membership_end
        )

        return JsonResponse({"success": True, "message": "Member created successfully"})
    
    except KeyError as e:
        return JsonResponse({"success": False, "error": f"Missing field: {str(e)}"}, status=400)
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)}, status=500)


@csrf_exempt
@require_http_methods(["GET"])
def get_all_members(request):
    """Get all members"""
    try:
        members = MemberProfile.objects.all().select_related('user')
        members_list = []
        
        for member in members:
            members_list.append({
                "id": member.id,
                "username": member.user.username,
                "email": member.user.email,
                "full_name": f"{member.user.first_name} {member.user.last_name}",
                "age": member.age,
                "goal": member.goal,
                "batch": member.batch,
                "experience": member.experience,
                "membership_months": member.membership_months,
                "months_left": member.membership_months_left,
                "is_active": member.is_active,
                "phone": member.phone,
                "created_at": member.created_at.strftime("%Y-%m-%d")
            })
        
        return JsonResponse({"success": True, "members": members_list})
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)}, status=500)


@csrf_exempt
@require_http_methods(["GET"])
def get_member_detail(request, member_id):
    """Get single member details"""
    try:
        member = MemberProfile.objects.select_related('user').get(id=member_id)
        
        data = {
            "id": member.id,
            "username": member.user.username,
            "email": member.user.email,
            "first_name": member.user.first_name,
            "last_name": member.user.last_name,
            "age": member.age,
            "goal": member.goal,
            "batch": member.batch,
            "experience": member.experience,
            "membership_months": member.membership_months,
            "months_left": member.membership_months_left,
            "is_active": member.is_active,
            "phone": member.phone,
            "address": member.address,
            "height": member.height,
            "weight": member.weight,
            "membership_start": member.membership_start.strftime("%Y-%m-%d") if member.membership_start else None,
            "membership_end": member.membership_end.strftime("%Y-%m-%d") if member.membership_end else None,
            "created_at": member.created_at.strftime("%Y-%m-%d")
        }
        
        return JsonResponse({"success": True, "member": data})
    except MemberProfile.DoesNotExist:
        return JsonResponse({"success": False, "error": "Member not found"}, status=404)
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)}, status=500)


@csrf_exempt
@require_http_methods(["PUT"])
def update_member(request, member_id):
    """Update member details"""
    try:
        member = MemberProfile.objects.get(id=member_id)
        data = json.loads(request.body)
        
        # Update user fields
        if "email" in data:
            member.user.email = data["email"]
        if "first_name" in data:
            member.user.first_name = data["first_name"]
        if "last_name" in data:
            member.user.last_name = data["last_name"]
        member.user.save()
        
        # Update member fields
        for field in ["age", "goal", "batch", "experience", "phone", "address", "height", "weight"]:
            if field in data:
                setattr(member, field, data[field])
        
        member.save()
        
        return JsonResponse({"success": True, "message": "Member updated successfully"})
    except MemberProfile.DoesNotExist:
        return JsonResponse({"success": False, "error": "Member not found"}, status=404)
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)}, status=500)


@csrf_exempt
@require_http_methods(["DELETE"])
def delete_member(request, member_id):
    """Delete member"""
    try:
        member = MemberProfile.objects.get(id=member_id)
        user = member.user
        member.delete()
        user.delete()
        
        return JsonResponse({"success": True, "message": "Member deleted successfully"})
    except MemberProfile.DoesNotExist:
        return JsonResponse({"success": False, "error": "Member not found"}, status=404)
    except Exception as e:
        return JsonResponse({"success": False, "error": str(e)}, status=500)
