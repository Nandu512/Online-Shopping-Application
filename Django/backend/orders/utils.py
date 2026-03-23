from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet
import os


def generate_invoice(order, items):
    file_path = f"invoice_{order.id}.pdf"

    doc = SimpleDocTemplate(file_path)
    styles = getSampleStyleSheet()

    elements = []

    # Title
    elements.append(Paragraph("INVOICE", styles['Title']))
    elements.append(Spacer(1, 10))

    # Order ID
    elements.append(Paragraph(f"Order ID: {order.id}", styles['Normal']))
    elements.append(Spacer(1, 10))

    # Items
    elements.append(Paragraph("Items:", styles['Heading3']))

    for item in items:
        name = item.product.name if item.product else item.spare_part.name
        elements.append(
            Paragraph(f"{name} - Quantity: {item.quantity}", styles['Normal'])
        )

    doc.build(elements)

    return file_path
from django.core.mail import EmailMessage


def send_invoice_email(user_email, file_path):
    email = EmailMessage(
        subject="Your Order Invoice",
        body="Thank you for your purchase. Invoice attached.",
        to=[user_email],
    )

    email.attach_file(file_path)
    email.send()