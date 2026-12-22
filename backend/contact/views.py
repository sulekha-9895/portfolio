from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_POST
from django.views.decorators.http import require_http_methods
from django.views.decorators.csrf import ensure_csrf_cookie
from django.core.validators import validate_email
from django.core.exceptions import ValidationError
from django.utils.decorators import method_decorator
from django.views.decorators.http import require_POST
import json
import logging

logger = logging.getLogger(__name__)

from .models import ContactMessage


@csrf_exempt
@require_POST
def submit_contact(request):
    try:
        data = json.loads(request.body)

        name = data.get('name', '').strip()
        email = data.get('email', '').strip()
        message = data.get('message', '').strip()

        if not name or not email or not message:
            return JsonResponse({
                'success': False,
                'message': 'All fields are required.'
            }, status=400)

        if len(name) > 100:
            return JsonResponse({
                'success': False,
                'message': 'Name is too long.'
            }, status=400)

        try:
            validate_email(email)
        except ValidationError:
            return JsonResponse({
                'success': False,
                'message': 'Please enter a valid email address.'
            }, status=400)

        contact = ContactMessage.objects.create(
            name=name,
            email=email,
            message=message
        )

        return JsonResponse({
            'success': True,
            'message': 'Your message has been sent successfully!'
        })

    except json.JSONDecodeError:
        return JsonResponse({
            'success': False,
            'message': 'Invalid request data.'
        }, status=400)

    except Exception:
    
     logger.exception("Contact form submission failed")
     return JsonResponse({
         'success': False,
         'message': 'Something went wrong. Please try again.'
     }, status=500)
