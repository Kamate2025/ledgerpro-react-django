from django.db import models

TYPES = [
('Income', 'Income'),
('Expenditure', 'Expenditure')
]
class Transaction(models.Model):
    date = models.DateField()
    description = models.CharField(max_length=200)
    transaction_type = models.CharField(max_length=20, choices=TYPES)
    balance = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return self.description
