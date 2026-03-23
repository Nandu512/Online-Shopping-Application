from django.urls import path
from .views import CreatePaymentView, OrderListView, RemoveOrderItemView,VerifyPaymentView

urlpatterns = [
     path('verify-payment/', VerifyPaymentView.as_view()),
     path('', OrderListView.as_view()),
    path('remove/<int:pk>/', RemoveOrderItemView.as_view()),
    path('create-payment/', CreatePaymentView.as_view()),  # Add this line for Razorpay integration
]