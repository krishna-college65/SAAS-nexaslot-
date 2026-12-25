from rest_framework import serializers
from .models import Category, Service


class CategorySerializer(serializers.ModelSerializer):

    class Meta:
        model = Category
        fields = [
            "id",
            "category_name",
        ]



class ServiceSerializer(serializers.ModelSerializer):

    category_name = serializers.CharField(
        source="category.category_name",
        read_only=True
    )

    business_name = serializers.CharField(
        source="business.business_name",
        read_only=True
    )


    class Meta:

        model = Service

        fields = [

            "id",

            "business",
            "business_name",

            "category",
            "category_name",

            "service_name",

            "description",

            "price",

            "image",

            "is_active",

            "is_complete",

            "created_at",

            "updated_at",

        ]


        read_only_fields = [

            "id",
            "business",
            "business_name",

            "created_at",
            "updated_at",

        ]