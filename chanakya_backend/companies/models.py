# companies/models.py
from django.db import models
from django.core.validators import MinLengthValidator

class Company(models.Model):
    # Id is automatically created by Django as 'id' (Primary Key) 
    
    # Company Name: Mandatory, min length 5 
    company_name = models.CharField(max_length=255, validators=[MinLengthValidator(5)])
    
    # Email ID: Mandatory, Valid Email 
    email_id = models.EmailField()
    
    # Company Code: Unique, Not mandatory 
    company_code = models.CharField(max_length=50, unique=True, blank=True, null=True)
    
    # Web site: Not mandatory, Valid URL 
    website = models.URLField(blank=True, null=True)
    
    # Created time: Mandatory, Auto-generated 
    created_time = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.company_name