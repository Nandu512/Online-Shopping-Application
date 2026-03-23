from django.urls import path
from .views import (
    ProductListView, ProductCreateView, ProductDetailView,
    SparePartListView, SparePartCreateView, SparePartDetailView
)

urlpatterns = [

    # Product URLs
    path('products/', ProductListView.as_view()),
    path('create/', ProductCreateView.as_view()),
    path('products/<int:pk>/', ProductDetailView.as_view()),

    # Spare Part URLs
    path('spareparts/', SparePartListView.as_view()),
    path('spareparts/create/', SparePartCreateView.as_view()),
    path('spareparts/<int:pk>/', SparePartDetailView.as_view()),
]