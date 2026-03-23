from rest_framework import serializers
from .models import Product, SparePart


class SparePartSerializer(serializers.ModelSerializer):
    product__name = serializers.CharField(source='product.name', read_only=True)
    class Meta:
        model = SparePart
        fields = ['id', 'name', 'product', 'product__name', 'image','price']


class ProductSerializer(serializers.ModelSerializer):
    spare_parts = SparePartSerializer(many=True, read_only=True)

    class Meta:
        model = Product
        fields = ['id', 'name', 'description', 'price', 'image', 'spare_parts']