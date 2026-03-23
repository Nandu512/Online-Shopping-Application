from rest_framework import serializers
from .models import OrderItem

class OrderItemSerializer(serializers.ModelSerializer):
    product_name = serializers.SerializerMethodField()
    price = serializers.SerializerMethodField()
    total_price = serializers.SerializerMethodField()

    class Meta:
        model = OrderItem
        fields = ['id', 'product_name', 'quantity', 'price', 'total_price']

    def get_product_name(self, obj):
        if obj.product: return obj.product.name
        if obj.spare_part: return f"Spare Part: {obj.spare_part.name}"
        return "Unknown Item"
    
    def get_price(self, obj):
        if obj.product: return obj.product.price
        if obj.spare_part: return obj.spare_part.price
        return 0
    
    def get_total_price(self, obj):
        if obj.product:
            return obj.product.price * obj.quantity
        if obj.spare_part:
            return obj.spare_part.price * obj.quantity
        return 0