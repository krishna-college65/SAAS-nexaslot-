from rest_framework import serializers
from .models import Appointment


class AppointmentSerializer(serializers.ModelSerializer):

    # Customer details
    customer_name = serializers.CharField(
        source="customer.username",
        read_only=True
    )

    customer_email = serializers.EmailField(
        source="customer.email",
        read_only=True
    )

    customer_phone = serializers.CharField(
        source="customer.phone",
        read_only=True
    )

    # Service details
    service_name = serializers.CharField(
        source="service.service_name",
        read_only=True
    )

    service_price = serializers.DecimalField(
        source="service.price",
        max_digits=10,
        decimal_places=2,
        read_only=True
    )

    class Meta:
        model = Appointment

        fields = [
            "id",

            "service",
            "service_name",
            "service_price",

            "customer",
            "customer_name",
            "customer_email",
            "customer_phone",

            "appointment_date",
            "appointment_time",

            "status",
            "created_at",
        ]

        read_only_fields = [
            "customer",
            "customer_name",
            "customer_email",
            "customer_phone",

            "service_name",
            "service_price",

            "status",
            "created_at",
        ]