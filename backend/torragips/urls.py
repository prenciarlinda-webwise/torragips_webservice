from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.authtoken.views import ObtainAuthToken
from rest_framework.throttling import AnonRateThrottle


class LoginRateThrottle(AnonRateThrottle):
    rate = '5/minute'


class LoginView(ObtainAuthToken):
    # No session auth here: a Django admin session cookie on the same domain made
    # SessionAuthentication demand a CSRF token, so the dashboard login got 403.
    authentication_classes = []
    throttle_classes = [LoginRateThrottle]


throttled_login = LoginView.as_view()

urlpatterns = [
    path('admin/dashboard/', include('dashboard.urls')),
    path('admin/', admin.site.urls),
    path('api/auth/login/', throttled_login, name='api-login'),
    path('api/', include('core.urls')),
    path('pdf/', include('pdf.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
