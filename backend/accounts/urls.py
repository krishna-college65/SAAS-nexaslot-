from django.urls import path

from .views import (
    OwnerSignupView,
    OwnerLoginView,
    CustomerSignupView,
    CustomerLoginView,
)


urlpatterns = [

    # Owner
    path(
        "OwnerSignup/",
        OwnerSignupView.as_view(),
        name="owner-signup",
    ),

    path(
        "OwnerLogin/",
        OwnerLoginView.as_view(),
        name="owner-login",
    ),

    # Customer
    path(
        "CustomerSignup/",
        CustomerSignupView.as_view(),
        name="customer-signup",
    ),

    path(
        "CustomerLogin/",
        CustomerLoginView.as_view(),
        name="customer-login",
    ),
]