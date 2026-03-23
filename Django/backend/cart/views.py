from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.shortcuts import get_object_or_404
from .models import Cart, CartItem
from .serializers import CartItemSerializer
from products.models import Product, SparePart
from django.conf import settings


# ➕ ADD TO CART
class AddToCartView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        user = request.user
        product_id = request.data.get('product')
        spare_part_id = request.data.get('spare_part')
        quantity = request.data.get('quantity', 1)

        if not product_id and not spare_part_id:
            return Response({"error": "Either product or spare_part is required"}, status=400)

        cart, created = Cart.objects.get_or_create(user=user)
        
        product = get_object_or_404(Product, id=product_id) if product_id else None
        spare_part = get_object_or_404(SparePart, id=spare_part_id) if spare_part_id else None

        cart_item, created = CartItem.objects.get_or_create(
            cart=cart,
            product=product,
            spare_part=spare_part
        )

        if not created:
            cart_item.quantity += int(quantity)
        else:
            cart_item.quantity = int(quantity)

        cart_item.save()

        return Response({"message": "Item added to cart"})


# 📄 VIEW CART
class ViewCartView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        cart, created = Cart.objects.get_or_create(user=request.user)
        items = CartItem.objects.filter(cart=cart)
        serializer = CartItemSerializer(items, many=True)
        return Response(serializer.data)


# ❌ REMOVE FROM CART
class RemoveFromCartView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):
        item = get_object_or_404(CartItem, id=pk, cart__user=request.user)
        item.delete()
        return Response({"message": "Item removed from cart"})