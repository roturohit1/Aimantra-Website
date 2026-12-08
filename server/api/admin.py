from django.contrib import admin

from .models import (
    Career,
    ContactLead,
    ContentBlock,
    JobApplication,
    Project,
    Service,
    SiteSettings,
)


@admin.register(Career)
class CareerAdmin(admin.ModelAdmin):
    list_display = (
        "designation",
        "department",
        "location",
        "employment_type",
        "vacancies",
        "is_active",
        "created_at",
    )
    list_filter = ("is_active", "department", "employment_type")
    search_fields = ("designation", "department", "location", "description")
    list_editable = ("is_active", "vacancies")


@admin.register(JobApplication)
class JobApplicationAdmin(admin.ModelAdmin):
    list_display = ("full_name", "email", "phone", "job", "created_at")
    list_filter = ("job", "created_at")
    search_fields = ("full_name", "email", "phone")
    readonly_fields = ("created_at",)


@admin.register(ContactLead)
class ContactLeadAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "company", "type", "source", "created_at")
    list_filter = ("type", "source", "created_at")
    search_fields = ("name", "email", "company", "message")
    readonly_fields = ("created_at",)


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "sector", "sort_order", "is_active")
    list_filter = ("is_active", "sector")
    search_fields = ("name", "slug", "summary")
    prepopulated_fields = {"slug": ("name",)}
    list_editable = ("sort_order", "is_active")


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ("title", "slug", "num", "sort_order", "is_active")
    list_editable = ("sort_order", "is_active")
    prepopulated_fields = {"slug": ("title",)}


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    def has_add_permission(self, request):
        return not SiteSettings.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(ContentBlock)
class ContentBlockAdmin(admin.ModelAdmin):
    list_display = ("key", "title", "updated_at")
    search_fields = ("key", "title")
