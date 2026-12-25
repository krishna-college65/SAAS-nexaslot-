from rest_framework import serializers
from .models import Availability


class AvailabilitySerializer(serializers.ModelSerializer):

    class Meta:
        model = Availability
        fields = "__all__"

    def validate(self, data):

        start_time = data.get("start_time")
        end_time = data.get("end_time")

        if start_time and end_time:

            if start_time >= end_time:
                raise serializers.ValidationError(
                    "End time must be greater than start time."
                )

        service = data.get("service")
        day = data.get("day")

        if service and day:

            queryset = Availability.objects.filter(
                service=service,
                day=day
            )

            if self.instance:
                queryset = queryset.exclude(
                    id=self.instance.id
                )

            if queryset.exists():
                raise serializers.ValidationError(
                    "Availability already exists for this service and day."
                )

        return data


    def create(self, validated_data):

        availability = Availability.objects.create(
            **validated_data
        )

        service = availability.service

        if service:
            service.is_complete = True
            service.save()

        return availability