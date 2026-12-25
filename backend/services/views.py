from rest_framework import generics
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.exceptions import ValidationError

from business.models import Business
from .models import Category, Service
from .serializers import CategorySerializer, ServiceSerializer


# ==================================================
# CATEGORY LIST (OWNER)
# ==================================================

class CategoryListView(generics.ListAPIView):

    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        business = Business.objects.get(
            owner=self.request.user
        )

        return Category.objects.filter(
            business=business
        ).order_by("category_name")



# ==================================================
# CATEGORY CREATE (OWNER)
# ==================================================

class CategoryCreateView(generics.CreateAPIView):

    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]


    def perform_create(self, serializer):

        business = Business.objects.get(
            owner=self.request.user
        )

        serializer.save(
            business=business
        )



# ==================================================
# CREATE SERVICE (OWNER)
# ==================================================

class ServiceCreateView(generics.CreateAPIView):

    serializer_class = ServiceSerializer
    permission_classes = [IsAuthenticated]


    def perform_create(self, serializer):

        business = Business.objects.get(
            owner=self.request.user
        )


        category = serializer.validated_data.get(
            "category"
        )


        if category.business != business:

            raise ValidationError(
                {
                    "category":
                    "Selected category does not belong to your business."
                }
            )


        serializer.save(
            business=business
        )



# ==================================================
# OWNER SERVICE LIST
# ==================================================


class OwnerServiceListView(generics.ListAPIView):

    serializer_class = ServiceSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):

        print("USER:", self.request.user)

        business = Business.objects.get(
            owner=self.request.user
        )

        print("BUSINESS:", business)

        services = Service.objects.filter(
            business=business
        )

        print("SERVICES:", services)

        return services.select_related(
            "category",
            "business"
        ).order_by("-created_at")


# ==================================================
# CUSTOMER SERVICE LIST
# ==================================================

class ServiceListView(generics.ListAPIView):

    serializer_class = ServiceSerializer
    permission_classes = [AllowAny]


    def get_queryset(self):

        queryset = Service.objects.filter(
            is_active=True
        ).select_related(
            "category",
            "business"
        )


        # ----------------------------
        # Business Filter
        # ----------------------------

        business_id = self.request.GET.get(
            "business"
        )


        if business_id:

            queryset = queryset.filter(
                business_id=business_id
            )


        # ----------------------------
        # Category Filter
        # ----------------------------

        category_id = self.request.GET.get(
            "category"
        )


        if category_id:

            queryset = queryset.filter(
                category_id=category_id
            )


        return queryset.order_by(
            "-created_at"
        )



# ==================================================
# CUSTOMER SERVICE DETAIL
# ==================================================

class ServiceDetailView(generics.RetrieveAPIView):

    queryset = Service.objects.filter(
        is_active=True
    )

    serializer_class = ServiceSerializer

    permission_classes = [AllowAny]
    
    