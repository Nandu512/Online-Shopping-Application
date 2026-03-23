from django.db import models
from django.conf import settings
from products.models import Product, SparePart


class Order(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Order {self.id} - {self.user}"


class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name='items')

    # Either product OR spare_part
    product = models.ForeignKey(Product, on_delete=models.CASCADE, null=True, blank=True)
    spare_part = models.ForeignKey(SparePart, on_delete=models.CASCADE, null=True, blank=True)

    quantity = models.IntegerField(default=1)

    # ✅ IMPORTANT: store price at time of order
    price = models.DecimalField(max_digits=10, decimal_places=2,null=True,blank=True)

    def __str__(self):
        if self.product:
            return f"{self.product.name} ({self.quantity})"
        elif self.spare_part:
            return f"{self.spare_part.name} ({self.quantity})"
        return "Invalid Item"