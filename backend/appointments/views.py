from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated

from .models import Appointment
from .serializers import AppointmentSerializer
from services.models import Service


# =========================================================
# CREATE APPOINTMENT - CUSTOMER
# =========================================================

class AppointmentCreateView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        if request.user.role != "CUSTOMER":
            return Response(
                {"error": "Only customers can book appointments."},
                status=status.HTTP_403_FORBIDDEN
            )

        service_id = request.data.get("service")
        appointment_date = request.data.get("appointment_date")
        appointment_time = request.data.get("appointment_time")

        if not service_id:
            return Response(
                {"error": "Service is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not appointment_date:
            return Response(
                {"error": "Appointment date is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if not appointment_time:
            return Response(
                {"error": "Appointment time is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            service = Service.objects.get(id=service_id)

        except Service.DoesNotExist:
            return Response(
                {"error": "Service not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        # Check if slot is already booked
        exists = Appointment.objects.filter(
            service=service,
            appointment_date=appointment_date,
            appointment_time=appointment_time,
            status__in=["Pending", "Confirmed"]
        ).exists()

        if exists:
            return Response(
                {"error": "This slot is already booked."},
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer = AppointmentSerializer(
            data={
                "service": service.id,
                "appointment_date": appointment_date,
                "appointment_time": appointment_time,
            }
        )

        if serializer.is_valid():

            appointment = serializer.save(
                customer=request.user
            )

            return Response(
                AppointmentSerializer(appointment).data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

# =========================================================
# OWNER - VIEW ALL APPOINTMENTS
# =========================================================

class OwnerAppointmentListView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        if request.user.role != "OWNER":
            return Response(
                {"error": "Only business owners can view appointments."},
                status=status.HTTP_403_FORBIDDEN
            )

        try:
            business = request.user.business
        except Exception:
            return Response(
                {"error": "Business profile not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        appointments = Appointment.objects.filter(
            service__business=business
        ).select_related(
            "service",
            "customer"
        ).order_by(
            "-appointment_date",
            "-appointment_time"
        )

        serializer = AppointmentSerializer(
            appointments,
            many=True
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )


# =========================================================
# OWNER - UPDATE APPOINTMENT STATUS
# =========================================================

class OwnerAppointmentStatusUpdateView(APIView):

    permission_classes = [IsAuthenticated]

    def patch(self, request, appointment_id):

        if request.user.role != "OWNER":
            return Response(
                {"error": "Only business owners can update appointment status."},
                status=status.HTTP_403_FORBIDDEN
            )

        try:
            business = request.user.business
        except Exception:
            return Response(
                {"error": "Business profile not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        try:
            appointment = Appointment.objects.get(
                id=appointment_id,
                service__business=business
            )
        except Appointment.DoesNotExist:
            return Response(
                {"error": "Appointment not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        new_status = request.data.get("status")

        valid_statuses = [
            "Pending",
            "Confirmed",
            "Completed",
            "Cancelled"
        ]

        if new_status not in valid_statuses:
            return Response(
                {
                    "error": "Invalid status.",
                    "allowed_statuses": valid_statuses
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        appointment.status = new_status
        appointment.save()

        return Response(
            AppointmentSerializer(appointment).data,
            status=status.HTTP_200_OK
        )


# =========================================================
# CUSTOMER - VIEW OWN APPOINTMENTS
# =========================================================

class CustomerAppointmentListView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request):

        if request.user.role != "CUSTOMER":
            return Response(
                {"error": "Only customers can view their appointments."},
                status=status.HTTP_403_FORBIDDEN
            )

        appointments = Appointment.objects.filter(
            customer=request.user
        ).select_related(
            "service"
        ).order_by(
            "-appointment_date",
            "-appointment_time"
        )

        serializer = AppointmentSerializer(
            appointments,
            many=True
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )


# =========================================================
# OLD CHECK APPOINTMENT
# =========================================================

class CustomerAppointmentCheckView(APIView):

    permission_classes = [IsAuthenticated]

    def get(self, request, appointment_id=None):

        if request.user.role != "CUSTOMER":
            return Response(
                {"error": "Only customers can check appointments."},
                status=status.HTTP_403_FORBIDDEN
            )

        appointments = Appointment.objects.filter(
            customer=request.user
        ).select_related(
            "service"
        )

        serializer = AppointmentSerializer(
            appointments,
            many=True
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )