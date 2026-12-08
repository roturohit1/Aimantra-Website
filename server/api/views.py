import logging
import os

from django.conf import settings
from django.contrib.auth import authenticate
from django.core.mail import EmailMessage
from rest_framework import mixins, status, viewsets
from rest_framework.authtoken.models import Token
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle, ScopedRateThrottle
from rest_framework.views import APIView

from .models import (
    Career,
    ContactLead,
    ContentBlock,
    JobApplication,
    Project,
    Service,
    SiteSettings,
)
from .permissions import (
    IsAuthenticatedOrReadOnly,
    PublicCreateAdminListDelete,
)
from .serializers import (
    CareerApplicationSerializer,
    CareerSerializer,
    ContactLeadSerializer,
    ContentBlockSerializer,
    JobApplicationSerializer,
    ProjectSerializer,
    ServiceSerializer,
    SiteSettingsSerializer,
)

logger = logging.getLogger(__name__)


class LoginView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request):
        username = (request.data.get("username") or "").strip()
        password = request.data.get("password") or ""
        if not username or not password:
            return Response(
                {"detail": "Username and password are required."},
                status=status.HTTP_400_BAD_REQUEST,
            )
        user = authenticate(username=username, password=password)
        if user is None or not user.is_active:
            return Response(
                {"detail": "Invalid credentials."},
                status=status.HTTP_401_UNAUTHORIZED,
            )
        token, _ = Token.objects.get_or_create(user=user)
        return Response(
            {
                "token": token.key,
                "username": user.username,
                "is_staff": user.is_staff,
            }
        )


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        Token.objects.filter(user=request.user).delete()
        return Response({"status": "ok"})


class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(
            {
                "username": request.user.username,
                "is_staff": request.user.is_staff,
                "email": request.user.email,
            }
        )


class DashboardStatsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(
            {
                "careers": Career.objects.count(),
                "careers_active": Career.objects.filter(is_active=True).count(),
                "applications": JobApplication.objects.count(),
                "leads": ContactLead.objects.count(),
                "projects": Project.objects.count(),
                "services": Service.objects.count(),
            }
        )


class CareerViewSet(viewsets.ModelViewSet):
    queryset = Career.objects.all()
    serializer_class = CareerSerializer
    pagination_class = None
    permission_classes = [IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        qs = super().get_queryset()
        if self.action == "list" and self.request.query_params.get("all") != "1":
            qs = qs.filter(is_active=True)
        return qs


class JobApplicationViewSet(
    mixins.CreateModelMixin,
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.DestroyModelMixin,
    viewsets.GenericViewSet,
):
    queryset = JobApplication.objects.select_related("job").all()
    serializer_class = JobApplicationSerializer
    pagination_class = None
    permission_classes = [PublicCreateAdminListDelete]


class ContactRateThrottle(AnonRateThrottle):
    """Limits public contact/lead submissions per visitor (CONTACT_RATE_LIMIT, e.g. "20/hour")."""

    scope = "contact"
    rate = os.getenv("CONTACT_RATE_LIMIT", "20/hour")


class ContactLeadViewSet(
    mixins.CreateModelMixin,
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.DestroyModelMixin,
    viewsets.GenericViewSet,
):
    queryset = ContactLead.objects.all()
    serializer_class = ContactLeadSerializer
    pagination_class = None
    permission_classes = [PublicCreateAdminListDelete]

    def get_throttles(self):
        # Public form submissions are rate limited; admin list/read/delete are not.
        if self.action == "create":
            return [ContactRateThrottle()]
        return super().get_throttles()


class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer
    pagination_class = None
    permission_classes = [IsAuthenticatedOrReadOnly]
    lookup_field = "slug"
    lookup_url_kwarg = "slug"

    def get_queryset(self):
        qs = super().get_queryset()
        if self.action == "list" and self.request.query_params.get("all") != "1":
            qs = qs.filter(is_active=True)
        return qs


class ServiceViewSet(viewsets.ModelViewSet):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer
    pagination_class = None
    permission_classes = [IsAuthenticatedOrReadOnly]
    lookup_field = "slug"
    lookup_url_kwarg = "slug"

    def get_queryset(self):
        qs = super().get_queryset()
        if self.action == "list" and self.request.query_params.get("all") != "1":
            qs = qs.filter(is_active=True)
        return qs


class SiteSettingsView(APIView):
    def get_permissions(self):
        if self.request.method in ("GET", "HEAD", "OPTIONS"):
            return [AllowAny()]
        return [IsAuthenticated()]

    def get(self, request):
        settings_obj = SiteSettings.load()
        return Response(SiteSettingsSerializer(settings_obj).data)

    def patch(self, request):
        settings_obj = SiteSettings.load()
        serializer = SiteSettingsSerializer(
            settings_obj, data=request.data, partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)

    def put(self, request):
        return self.patch(request)


class ContentBlockViewSet(
    mixins.ListModelMixin,
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    mixins.CreateModelMixin,
    viewsets.GenericViewSet,
):
    queryset = ContentBlock.objects.all()
    serializer_class = ContentBlockSerializer
    pagination_class = None
    permission_classes = [IsAuthenticatedOrReadOnly]
    lookup_field = "key"
    lookup_url_kwarg = "key"


class HealthView(APIView):
    authentication_classes = []
    permission_classes = []

    def get(self, request):
        return Response({"status": "ok", "service": "aimantra-api"}, status=status.HTTP_200_OK)


class CareerApplicationView(APIView):
    authentication_classes = []
    permission_classes = []
    parser_classes = [MultiPartParser, FormParser]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "careers"

    def post(self, request):
        if not careers_email_configured():
            return Response(
                {
                    "code": "not_configured",
                    "detail": "Online applications are not available right now.",
                },
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )

        serializer = CareerApplicationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        resume = data["resume"]

        body = "\n".join(
            [
                "New general application from the AiMantra Careers page.",
                "",
                f"Name: {data['full_name']}",
                f"Email: {data['email']}",
                f"Phone: {data['phone']}",
                f"Position of interest: {data['position']}",
                f"Experience: {data['experience']}",
                f"LinkedIn / portfolio: {data.get('portfolio_url') or '-'}",
                "",
                "Introduction:",
                data["introduction"],
            ]
        )
        message = EmailMessage(
            subject=f"Careers application: {data['full_name']} ({data['position']})",
            body=body,
            from_email=settings.DEFAULT_FROM_EMAIL,
            to=settings.CAREERS_EMAIL_TO,
            reply_to=[data["email"]],
        )
        safe_name = os.path.basename(resume.name)[:120] or "resume"
        message.attach(
            safe_name,
            resume.read(),
            getattr(resume, "content_type", None) or "application/octet-stream",
        )

        try:
            message.send(fail_silently=False)
        except Exception:
            logger.exception("Careers application email failed")
            return Response(
                {
                    "code": "send_failed",
                    "detail": "We couldn't send your application. Please try again or email us.",
                },
                status=status.HTTP_502_BAD_GATEWAY,
            )

        ContactLead.objects.create(
            type="careers",
            name=data["full_name"],
            email=data["email"],
            company="",
            source="careers",
            message=(
                f"{data['position']} | {data['experience']} | {data['phone']} | "
                f"{data.get('portfolio_url') or '-'}\n\n{data['introduction']}"
            ),
        )
        return Response({"status": "received"}, status=status.HTTP_201_CREATED)


def careers_email_configured():
    return bool(settings.CAREERS_EMAIL_TO) and (
        bool(settings.EMAIL_HOST)
        or settings.EMAIL_BACKEND != "django.core.mail.backends.smtp.EmailBackend"
    )
