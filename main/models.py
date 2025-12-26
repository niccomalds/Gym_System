from django.db import models
from django.contrib.auth.models import User


class GymMember(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    phone_number = models.CharField(max_length=15, blank=True, null=True)
    date_of_birth = models.DateField(blank=True, null=True)
    membership_type = models.CharField(max_length=20, choices=[
        ('basic', 'Basic'),
        ('premium', 'Premium'),
        ('annual', 'Annual'),
    ], default='basic')
    membership_start_date = models.DateField(auto_now_add=True)
    is_active_member = models.BooleanField(default=True)
    date_joined = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f'{self.user.first_name} {self.user.last_name} ({self.user.email})'
