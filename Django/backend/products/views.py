from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Product, SparePart
from .serializers import ProductSerializer, SparePartSerializer
from django.shortcuts import get_object_or_404


# 📄 GET ALL PRODUCTS
class ProductListView(APIView):
    def get(self, request):
        products = Product.objects.all()
        serializer = ProductSerializer(products, many=True)
        return Response(serializer.data)


# 📄 GET SINGLE PRODUCT + SPARE PARTS
class ProductDetailView(APIView):
    def get(self, request, pk):
        product = get_object_or_404(Product, pk=pk)
        serializer = ProductSerializer(product)
        return Response(serializer.data)

    def put(self, request, pk):
        product = get_object_or_404(Product, pk=pk)
        serializer = ProductSerializer(product, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors)

    def delete(self, request, pk):
        product = get_object_or_404(Product, pk=pk)
        product.delete()
        return Response({"message": "Product deleted successfully"})


# ➕ CREATE PRODUCT
class ProductCreateView(APIView):
    def post(self, request):
        serializer = ProductSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors)


# ➕ ADD SPARE PART
class SparePartCreateView(APIView):
    def post(self, request):
        serializer = SparePartSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)

        return Response(serializer.errors)


# 📄 GET ALL SPARE PARTS
class SparePartListView(APIView):
    def get(self, request):
        spare_parts = SparePart.objects.all()
        serializer = SparePartSerializer(spare_parts, many=True)
        return Response(serializer.data)


# 📄 GET SINGLE SPARE PART
class SparePartDetailView(APIView):
    def get(self, request, pk):
        spare_part = get_object_or_404(SparePart, pk=pk)
        serializer = SparePartSerializer(spare_part)
        return Response(serializer.data)

    def put(self, request, pk):
        spare_part = get_object_or_404(SparePart, pk=pk)
        serializer = SparePartSerializer(spare_part, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors)

    def delete(self, request, pk):
        spare_part = get_object_or_404(SparePart, pk=pk)
        spare_part.delete()
        return Response({"message": "Spare part deleted successfully"})