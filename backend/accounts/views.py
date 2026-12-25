from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken

from .serializers import (
    OwnerSignupSerializer,
    CustomerSignupSerializer,
    LoginSerializer,
)


class OwnerSignupView(generics.CreateAPIView):

    serializer_class = OwnerSignupSerializer

    def create(self, request, *args, **kwargs):

        print("========== OWNER SIGNUP ==========")
        print(request.data)
        print("==================================")

        serializer = self.get_serializer(
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()

            return Response(
                serializer.data,
                status=status.HTTP_201_CREATED,
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )


class CustomerSignupView(generics.CreateAPIView):

    serializer_class = CustomerSignupSerializer

    def create(self, request, *args, **kwargs):

        print("========== CUSTOMER SIGNUP ==========")
        print(request.data)
        print("=====================================")

        serializer = self.get_serializer(
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()

            return Response(
                {
                    "message": "Customer account created successfully.",
                    "username": serializer.data["username"],
                },
                status=status.HTTP_201_CREATED,
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )


class OwnerLoginView(generics.GenericAPIView):

    serializer_class = LoginSerializer

    def post(self, request):

        serializer = self.get_serializer(
            data=request.data
        )

        serializer.is_valid(
            raise_exception=True
        )

        user = serializer.validated_data["user"]

        if user.role != "OWNER":
            return Response(
                {
                    "error": "This account is not a Business Owner account."
                },
                status=status.HTTP_403_FORBIDDEN,
            )

        refresh = RefreshToken.for_user(user)

        return Response(
            {
                "access": str(refresh.access_token),
                "refresh": str(refresh),
                "username": user.username,
                "role": user.role,
            },
            status=status.HTTP_200_OK,
        )


class CustomerLoginView(generics.GenericAPIView):

    serializer_class = LoginSerializer

    def post(self, request):

        serializer = self.get_serializer(
            data=request.data
        )

        serializer.is_valid(
            raise_exception=True
        )

        user = serializer.validated_data["user"]

        if user.role != "CUSTOMER":
            return Response(
                {
                    "error": "This account is not a Customer account."
                },
                status=status.HTTP_403_FORBIDDEN,
            )

        refresh = RefreshToken.for_user(user)

        return Response(
            {
                "access": str(refresh.access_token),
                "refresh": str(refresh),
                "username": user.username,
                "role": user.role,
            },
            status=status.HTTP_200_OK,
        )