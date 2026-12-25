from datetime import datetime, date, timedelta

from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from appointments.models import Appointment
from business.models import Business

from .models import Availability
from .serializers import AvailabilitySerializer
from .utils import generate_slots



class AvailabilityCreateView(APIView):

    permission_classes = [IsAuthenticated]


    def post(self, request):

        try:
            business = Business.objects.get(
                owner=request.user
            )

        except Business.DoesNotExist:

            return Response(
                {
                    "error": "Business profile not found"
                },
                status=status.HTTP_404_NOT_FOUND
            )


        service_id = request.data.get("service")


        try:

            service = business.services.get(
                id=service_id
            )

        except:

            return Response(
                {
                    "error": "Invalid service"
                },
                status=status.HTTP_400_BAD_REQUEST
            )



        availability = Availability.objects.filter(
            service=service,
            day=request.data.get("day")
        ).first()



        if availability:

            serializer = AvailabilitySerializer(
                availability,
                data=request.data
            )

        else:

            serializer = AvailabilitySerializer(
                data=request.data
            )



        if serializer.is_valid():

            serializer.save(
                service=service
            )

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )



        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )





class SlotAPIView(APIView):


    def get(self, request):

        service_id = request.GET.get("service")
        selected_date = request.GET.get("date")


        if not service_id or not selected_date:
            return Response([])



        day = datetime.strptime(
            selected_date,
            "%Y-%m-%d"
        ).strftime("%A")



        availability = Availability.objects.filter(
            service_id=service_id,
            day=day,
            is_closed=False
        ).first()



        if not availability:

            return Response([])



        slots = generate_slots(
            availability.start_time,
            availability.end_time,
            30
        )



        booked = Appointment.objects.filter(
            service_id=service_id,
            appointment_date=selected_date
        ).values_list(
            "appointment_time",
            flat=True
        )



        booked_slots = [
            t.strftime("%H:%M")
            for t in booked
        ]



        available_slots = [
            slot
            for slot in slots
            if slot not in booked_slots
        ]



        return Response(
            available_slots
        )





class CalendarAPIView(APIView):


    def get(self, request):

        service_id = request.GET.get(
            "service"
        )


        if not service_id:
            return Response([])



        today = date.today()

        response = []



        for i in range(30):

            current_date = today + timedelta(
                days=i
            )

            day = current_date.strftime(
                "%A"
            )



            availability = Availability.objects.filter(
                service_id=service_id,
                day=day,
                is_closed=False
            ).first()



            if availability:


                slots = generate_slots(
                    availability.start_time,
                    availability.end_time,
                    30
                )


                booked = Appointment.objects.filter(
                    service_id=service_id,
                    appointment_date=current_date
                ).values_list(
                    "appointment_time",
                    flat=True
                )


                booked_slots = [
                    t.strftime("%H:%M")
                    for t in booked
                ]


                available_slots = [
                    slot
                    for slot in slots
                    if slot not in booked_slots
                ]


                status_text = (
                    "Available"
                    if available_slots
                    else "Closed"
                )


            else:

                status_text = "Closed"



            response.append({

                "date": current_date.strftime(
                    "%Y-%m-%d"
                ),

                "day": day,

                "status": status_text

            })



        return Response(response)