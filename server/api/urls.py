from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    CareerApplicationView,
    CareerViewSet,
    ContactLeadViewSet,
    ContentBlockViewSet,
    DashboardStatsView,
    HealthView,
    JobApplicationViewSet,
    LoginView,
    LogoutView,
    MeView,
    ProjectViewSet,
    ServiceViewSet,
    SiteSettingsView,
)

router = DefaultRouter()
router.register(r"career", CareerViewSet, basename="career")
router.register(r"jobapplication", JobApplicationViewSet, basename="jobapplication")
router.register(r"contact", ContactLeadViewSet, basename="contact")
router.register(r"projects", ProjectViewSet, basename="projects")
router.register(r"services", ServiceViewSet, basename="services")
router.register(r"content-blocks", ContentBlockViewSet, basename="content-blocks")

urlpatterns = [
    path("health/", HealthView.as_view(), name="health"),
    path("auth/login/", LoginView.as_view(), name="auth-login"),
    path("auth/logout/", LogoutView.as_view(), name="auth-logout"),
    path("auth/me/", MeView.as_view(), name="auth-me"),
    path("dashboard/", DashboardStatsView.as_view(), name="dashboard"),
    path("site-settings/", SiteSettingsView.as_view(), name="site-settings"),
    path("careers/apply/", CareerApplicationView.as_view(), name="careers-apply"),
    path("", include(router.urls)),
]
