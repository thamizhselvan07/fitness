from django.core.management.base import BaseCommand
from fitness.equipment.models import Equipment, EquipmentUsage
from fitness.members.models import MemberProfile, Attendance
from fitness.authentication.models import User


class Command(BaseCommand):
    help = 'Create sample data for ML model training'

    def handle(self, *args, **options):
        self.stdout.write(self.style.WARNING('Creating sample data for ML models...\n'))

        # 1. Create sample Equipment Usage data (for Traffic Prediction)
        self.stdout.write('[1] Creating Equipment Usage data...')
        equipment_usage_data = [
            # Monday morning batches
            {'day_of_week': 1, 'batch_size': 20, 'month': 12, 'equipment_load': 45},
            {'day_of_week': 1, 'batch_size': 30, 'month': 12, 'equipment_load': 65},
            {'day_of_week': 1, 'batch_size': 15, 'month': 12, 'equipment_load': 35},
            # Wednesday batches
            {'day_of_week': 3, 'batch_size': 25, 'month': 12, 'equipment_load': 55},
            {'day_of_week': 3, 'batch_size': 35, 'month': 12, 'equipment_load': 75},
            {'day_of_week': 3, 'batch_size': 20, 'month': 12, 'equipment_load': 48},
            # Friday batches
            {'day_of_week': 5, 'batch_size': 40, 'month': 12, 'equipment_load': 85},
            {'day_of_week': 5, 'batch_size': 50, 'month': 12, 'equipment_load': 95},
            {'day_of_week': 5, 'batch_size': 30, 'month': 12, 'equipment_load': 70},
            # Low traffic days
            {'day_of_week': 2, 'batch_size': 10, 'month': 12, 'equipment_load': 25},
            {'day_of_week': 4, 'batch_size': 15, 'month': 12, 'equipment_load': 30},
            {'day_of_week': 6, 'batch_size': 12, 'month': 12, 'equipment_load': 28},
            # Add more variety
            {'day_of_week': 7, 'batch_size': 25, 'month': 12, 'equipment_load': 58},
            {'day_of_week': 1, 'batch_size': 45, 'month': 11, 'equipment_load': 88},
            {'day_of_week': 3, 'batch_size': 50, 'month': 11, 'equipment_load': 92},
        ]

        count = 0
        for data in equipment_usage_data:
            _, created = EquipmentUsage.objects.get_or_create(**data)
            if created:
                count += 1

        self.stdout.write(self.style.SUCCESS(f'   ✓ Created {count} equipment usage records'))

        # 2. Create sample Attendance data (for Churn Prediction)
        self.stdout.write('\n[2] Creating Attendance data...')

        # Create test members if they don't exist
        test_users = [
            {'username': 'member1', 'password': 'password123', 'role': 'member'},
            {'username': 'member2', 'password': 'password123', 'role': 'member'},
            {'username': 'member3', 'password': 'password123', 'role': 'member'},
        ]

        created_members = []
        for user_data in test_users:
            try:
                user, created = User.objects.get_or_create(
                    username=user_data['username'],
                    defaults={'role': user_data['role']}
                )
                if created:
                    user.set_password(user_data['password'])
                    user.save()
                
                # Create/get member profile
                member, _ = MemberProfile.objects.get_or_create(
                    user=user,
                    defaults={
                        'age': 25,
                        'goal': 'muscle gain',
                        'batch': 'Morning 6-8 AM',
                        'membership_months': 6,
                        'experience': 'beginner'
                    }
                )
                created_members.append(member)
            except Exception as e:
                self.stdout.write(self.style.ERROR(f'   Error creating user {user_data["username"]}: {e}'))

        # Create attendance records for training
        attendance_data = [
            # High attendance, low changes, good for renewal
            {'days_attended': 20, 'routine_changes': 1, 'membership_months': 6, 'will_renew': True},
            {'days_attended': 22, 'routine_changes': 2, 'membership_months': 8, 'will_renew': True},
            {'days_attended': 18, 'routine_changes': 0, 'membership_months': 5, 'will_renew': True},
            {'days_attended': 25, 'routine_changes': 3, 'membership_months': 10, 'will_renew': True},
            # Low attendance, high changes, might not renew
            {'days_attended': 5, 'routine_changes': 5, 'membership_months': 3, 'will_renew': False},
            {'days_attended': 8, 'routine_changes': 6, 'membership_months': 4, 'will_renew': False},
            {'days_attended': 3, 'routine_changes': 4, 'membership_months': 2, 'will_renew': False},
            {'days_attended': 6, 'routine_changes': 7, 'membership_months': 3, 'will_renew': False},
            # Medium attendance
            {'days_attended': 12, 'routine_changes': 2, 'membership_months': 4, 'will_renew': True},
            {'days_attended': 14, 'routine_changes': 3, 'membership_months': 5, 'will_renew': True},
            {'days_attended': 10, 'routine_changes': 4, 'membership_months': 3, 'will_renew': False},
        ]

        attendance_count = 0
        for i, data in enumerate(attendance_data):
            try:
                member = created_members[i % len(created_members)]
                Attendance.objects.create(
                    member=member,
                    **data
                )
                attendance_count += 1
            except Exception as e:
                self.stdout.write(self.style.ERROR(f'   Error creating attendance record: {e}'))

        self.stdout.write(self.style.SUCCESS(f'   ✓ Created {attendance_count} attendance records'))

        self.stdout.write(self.style.SUCCESS('\n✅ Sample data created successfully!'))
        self.stdout.write(self.style.WARNING('\nNow you can:'))
        self.stdout.write('   1. Run: python manage.py train_ml_models')
        self.stdout.write('   2. Or use the frontend to train models individually')
