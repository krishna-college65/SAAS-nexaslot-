from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .models import Business
from .serializers import BusinessSerializer


class BusinessCreateView(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        # Agar business already hai
        if Business.objects.filter(owner=request.user).exists():
            return Response(
                {
                    "message": "Business Profile already exists."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        serializer = BusinessSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save(owner=request.user)
            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )