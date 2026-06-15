from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string
from django.conf import settings
from email.mime.image import MIMEImage
import os


def send_html_email(subject, template, context, to_email):
    html_content = render_to_string(template, context)

    email = EmailMultiAlternatives(
        subject,
        "",
        settings.EMAIL_HOST_USER,
        [to_email],
    )

    email.attach_alternative(html_content, "text/html")

    # ✅ Attach logo as CID image
    logo_path = os.path.join(settings.BASE_DIR, "static", "logo.png")

    with open(logo_path, "rb") as f:
        logo = MIMEImage(f.read())
        logo.add_header("Content-ID", "<logo_image>")
        logo.add_header("Content-Disposition", "inline", filename="logo.png")
        email.attach(logo)

    email.send()