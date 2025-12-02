from django.core.management.base import BaseCommand
import sys
import os

# Add ml_models to path
ml_models_path = os.path.join(os.path.dirname(__file__), '..', '..', 'ml_models')
sys.path.insert(0, ml_models_path)

from traffic.train_traffic_model import train_traffic_model_from_db
from churn.train_churn_model import train_churn_model_from_db

class Command(BaseCommand):
    help = 'Train all ML models'

    def handle(self, *args, **options):
        self.stdout.write(self.style.WARNING('Training ML models...'))
        
        # Train Traffic Model
        try:
            result = train_traffic_model_from_db()
            self.stdout.write(self.style.SUCCESS(f'✓ Traffic Model: {result}'))
        except Exception as e:
            self.stdout.write(self.style.ERROR(f'✗ Traffic Model: {str(e)}'))
        
        # Train Churn Model
        try:
            result = train_churn_model_from_db()
            self.stdout.write(self.style.SUCCESS(f'✓ Churn Model: {result}'))
        except Exception as e:
            self.stdout.write(self.style.ERROR(f'✗ Churn Model: {str(e)}'))
        
        self.stdout.write(self.style.SUCCESS('\n✅ ML training completed!'))