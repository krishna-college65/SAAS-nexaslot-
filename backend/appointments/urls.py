from django.urls import path

from .views import (
    AppointmentCreateView,
    OwnerAppointmentListView,
    OwnerAppointmentStatusUpdateView,
    CustomerAppointmentCheckView,
    CustomerAppointmentListView,
)


urlpatterns = [

    path(
        "create/",
        AppointmentCreateView.as_view(),
        name="appointment-create",
    ),

    path(
        "owner/",
        OwnerAppointmentListView.as_view(),
        name="owner-appointments",
    ),

    path(
        "owner/<int:appointment_id>/status/",
        OwnerAppointmentStatusUpdateView.as_view(),
        name="owner-appointment-status",
    ),

    path(
        "check/",
        CustomerAppointmentCheckView.as_view(),
        name="customer-appointment-check",
    ),

    path(
        "customer/",
        CustomerAppointmentListView.as_view(),
        name="customer-appointments",
    ),
]