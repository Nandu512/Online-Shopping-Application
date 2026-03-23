from django.db import models


class Product(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField()

    # ✅ never NULL
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0)

    image = models.ImageField(upload_to='products/', null=True, blank=True)

    def __str__(self):
        return self.name


class SparePart(models.Model):
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="spare_parts"
    )

    name = models.CharField(max_length=200)

    # ✅ FIXED (no null)
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0)

    image = models.ImageField(upload_to='spareparts/', null=True, blank=True)

    def __str__(self):
        return self.name