from django.db import models
from django.conf import settings
from products.models import Product, SparePart


class Cart(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)

    def __str__(self):
        return str(self.user)


class CartItem(models.Model):
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey(Product, on_delete=models.CASCADE, null=True, blank=True)
    spare_part = models.ForeignKey(SparePart, on_delete=models.CASCADE, null=True, blank=True)
    quantity = models.IntegerField(default=1)

    def __str__(self):
        if self.product:
            return f"{self.product.name} ({self.quantity})"
        if self.spare_part:
            return f"Spare Part: {self.spare_part.name} ({self.quantity})"
        return f"Item ({self.quantity})"