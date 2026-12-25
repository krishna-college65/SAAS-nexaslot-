from django.db import models
from business.models import Business


class Category(models.Model):

    business = models.ForeignKey(
        Business,
        on_delete=models.CASCADE,
        related_name="categories"
    )

    category_name = models.CharField(max_length=100)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.category_name


class Service(models.Model):

    business = models.ForeignKey(
        Business,
        on_delete=models.CASCADE,
        related_name="services"
    )

    category = models.ForeignKey(
        Category,
        on_delete=models.CASCADE,
        related_name="services"
    )

    service_name = models.CharField(max_length=150)

    description = models.TextField(blank=True)

    price = models.DecimalField(
        max_digits=8,
        decimal_places=2
    )

    image = models.ImageField(
        upload_to="service_images/",
        blank=True,
        null=True
    )

    is_active = models.BooleanField(default=True)

    # NEW FIELD
    is_complete = models.BooleanField(default=False)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.service_name