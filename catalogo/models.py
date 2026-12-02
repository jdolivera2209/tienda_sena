from django.db import models
from django.urls import reverse


class Producto(models.Model):

    nombre = models.CharField(max_length=100)
    descripcion = models.TextField(blank=True)
    precio = models.DecimalField(max_digits=10, decimal_places=2)
    disponible = models.BooleanField(default=True)

    imagen = models.ImageField(
        upload_to='productos/',
        blank=True,
        null=True
    )

    def __str__(self):
        return self.nombre

    def get_absolute_url(self):
        return reverse(
            'catalogo:detalle',
            args=[self.pk]
        )