from rest_framework import serializers
from .models import CartItem

class CartItemSerializer(serializers.ModelSerializer):
    product_name = serializers.SerializerMethodField()
    product_price = serializers.SerializerMethodField()
    spare_part_price = serializers.SerializerMethodField()

    class Meta:
        model = CartItem
        fields = ['id', 'product', 'spare_part', 'product_name', 'product_price', 'spare_part_price', 'quantity']

    def get_product_name(self, obj):
        if obj.product: return obj.product.name
        if obj.spare_part: return f"Spare Part: {obj.spare_part.name}"
        return "Unknown Item"
    
    def get_product_price(self, obj):
        if obj.product: return obj.product.price
        return None
    
    def get_spare_part_price(self, obj):
        if obj.spare_part: return obj.spare_part.price
        return None