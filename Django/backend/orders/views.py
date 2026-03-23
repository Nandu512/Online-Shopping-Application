from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.shortcuts import get_object_or_404
from django.conf import settings
from .utils import generate_invoice, send_invoice_email

import razorpay

from .models import Order, OrderItem
from cart.models import Cart, CartItem
from .serializers import OrderItemSerializer

# ✅ IMPORT THESE (you created earlier)



# 📦 CREATE RAZORPAY ORDER
class CreatePaymentView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            user = request.user
            cart = get_object_or_404(Cart, user=user)
            cart_items = CartItem.objects.filter(cart=cart)

            if not cart_items.exists():
                return Response({"error": "Cart is empty"}, status=400)

            total_amount = 0

            for item in cart_items:
                if item.product:
                    total_amount += item.product.price * item.quantity
                elif item.spare_part:
                    total_amount += item.spare_part.price * item.quantity

            amount = int(total_amount * 100)  # 💰 convert to paise

            client = razorpay.Client(
                auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET)
            )

            razorpay_order = client.order.create({
                "amount": amount,
                "currency": "INR",
                "payment_capture": 1
            })

            return Response({
                "order_id": razorpay_order["id"],
                "amount": razorpay_order["amount"],
                "key": settings.RAZORPAY_KEY_ID
            })

        except Exception as e:
            print("RAZORPAY ERROR:", str(e))
            return Response({"error": str(e)}, status=500)


# ✅ VERIFY PAYMENT + CREATE ORDER + SEND INVOICE
class VerifyPaymentView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        try:
            data = request.data

            client = razorpay.Client(
                auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET)
            )

            # 🔐 VERIFY SIGNATURE
            client.utility.verify_payment_signature({
                "razorpay_order_id": data.get("razorpay_order_id"),
                "razorpay_payment_id": data.get("razorpay_payment_id"),
                "razorpay_signature": data.get("razorpay_signature"),
            })

            user = request.user
            cart = get_object_or_404(Cart, user=user)
            cart_items = CartItem.objects.filter(cart=cart)

            if not cart_items.exists():
                return Response({"error": "Cart empty"}, status=400)

            # 📦 CREATE ORDER
            order = Order.objects.create(user=user)

            order_items = []

            for item in cart_items:
                order_item = OrderItem.objects.create(
                    order=order,
                    product=item.product,
                    spare_part=item.spare_part,
                    quantity=item.quantity
                )
                order_items.append(order_item)

            # 📄 GENERATE PDF INVOICE
            file_path = generate_invoice(order, order_items)

            # 📧 SEND EMAIL
            if user.email:
                send_invoice_email(user.email, file_path)

            # 🧹 CLEAR CART
            cart_items.delete()

            return Response({
                "message": "Payment successful & Invoice sent",
                "order_id": order.id
            })

        except Exception as e:
            print("VERIFY ERROR:", str(e))
            return Response({"error": str(e)}, status=400)


# 📄 VIEW ORDERS
class OrderListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        items = OrderItem.objects.filter(order__user=request.user)
        serializer = OrderItemSerializer(items, many=True)
        return Response(serializer.data)


# ❌ REMOVE ORDER ITEM
class RemoveOrderItemView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):
        item = get_object_or_404(
            OrderItem,
            id=pk,
            order__user=request.user
        )
        item.delete()

        return Response({"message": "Order item removed"})