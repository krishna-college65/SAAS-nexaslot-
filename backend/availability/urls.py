from django.urls import path
from .views import (
    AvailabilityCreateView,
    SlotAPIView,
    CalendarAPIView,
)

urlpatterns = [

    # Create / Update Availability
    path(
        "create/",
        AvailabilityCreateView.as_view(),
        name="availability-create",
    ),

    # Available Slots
    path(
        "slots/",
        SlotAPIView.as_view(),
        name="availability-slots",
    ),

    # Calendar Availability
    path(
        "calendar/",
        CalendarAPIView.as_view(),
        name="availability-calendar",
    ),

]