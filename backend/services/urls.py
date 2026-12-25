from django.urls import path
from .views import ServiceDetailView

from .views import (
    CategoryListView,
    CategoryCreateView,
    ServiceCreateView,
    OwnerServiceListView,
    ServiceListView,
)

urlpatterns = [

    # -----------------------------
    # Category
    # -----------------------------
    path(
        "categories/",
        CategoryListView.as_view(),
        name="category-list",
    ),

    path(
        "categories/create/",
        CategoryCreateView.as_view(),
        name="category-create",
    ),

    # -----------------------------
    # Service
    # -----------------------------
    path(
        "create/",
        ServiceCreateView.as_view(),
        name="service-create",
    ),

    path(
        "my-services/",
        OwnerServiceListView.as_view(),
        name="owner-services",
    ),

    # -----------------------------
    # Customer API
    # -----------------------------
    path(
        "",
        ServiceListView.as_view(),
        name="service-list",
    ),
    path(
    "<int:pk>/",
    ServiceDetailView.as_view(),
    name="service-detail",
),
]
