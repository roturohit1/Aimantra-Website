from django.core.validators import FileExtensionValidator
from django.db import models


class Career(models.Model):
    """Open role shown on the Careers page."""

    designation = models.CharField(max_length=200)
    department = models.CharField(max_length=120, blank=True, default="")
    employment_type = models.CharField(max_length=80, blank=True, default="Full-time")
    work_mode = models.JSONField(default=list, blank=True)
    location = models.CharField(max_length=200, blank=True, default="")
    salary = models.CharField(max_length=120, blank=True, default="")
    experience_required = models.CharField(max_length=120, blank=True, default="")
    vacancies = models.PositiveIntegerField(default=1)
    description = models.TextField(blank=True, default="")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Career"
        verbose_name_plural = "Careers"

    def __str__(self):
        return self.designation


class JobApplication(models.Model):
    """Application submitted against an open role."""

    job = models.ForeignKey(
        Career,
        on_delete=models.CASCADE,
        related_name="applications",
    )
    full_name = models.CharField(max_length=200)
    email = models.EmailField()
    phone = models.CharField(max_length=40)
    experience = models.CharField(max_length=120, blank=True, default="")
    cover_letter = models.TextField(blank=True, default="")
    resume = models.FileField(
        upload_to="resumes/%Y/%m/",
        validators=[FileExtensionValidator(allowed_extensions=["pdf", "doc", "docx"])],
    )
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Job application"
        verbose_name_plural = "Job applications"

    def __str__(self):
        return f"{self.full_name} → {self.job.designation}"


class ContactLead(models.Model):
    """Contact / newsletter enquiry from the website."""

    type = models.CharField(max_length=40, default="contact")
    name = models.CharField(max_length=200)
    email = models.EmailField()
    company = models.CharField(max_length=200, blank=True, default="")
    source = models.CharField(max_length=120, blank=True, default="")
    message = models.TextField(blank=True, default="")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        verbose_name = "Contact lead"
        verbose_name_plural = "Contact leads"

    def __str__(self):
        return f"{self.name} <{self.email}>"


class Project(models.Model):
    """Portfolio project shown on the public site."""

    slug = models.SlugField(max_length=80, unique=True)
    name = models.CharField(max_length=200)
    short = models.CharField(max_length=120, blank=True, default="")
    sector = models.CharField(max_length=200, blank=True, default="")
    type = models.CharField(max_length=200, blank=True, default="")
    year = models.CharField(max_length=40, blank=True, default="Live")
    summary = models.TextField(blank=True, default="")
    built = models.JSONField(default=list, blank=True)
    services = models.JSONField(default=list, blank=True)
    note = models.CharField(max_length=200, blank=True, default="")
    url = models.URLField(blank=True, default="")
    host = models.CharField(max_length=200, blank=True, default="")
    case_study = models.CharField(max_length=200, blank=True, default="")
    desktop = models.CharField(max_length=300, blank=True, default="")
    mobile = models.CharField(max_length=300, blank=True, default="")
    reel = models.CharField(max_length=300, blank=True, default="")
    poster = models.CharField(max_length=300, blank=True, default="")
    workflow = models.CharField(max_length=300, blank=True, default="")
    alt = models.CharField(max_length=500, blank=True, default="")
    mobile_alt = models.CharField(max_length=500, blank=True, default="")
    caption = models.CharField(max_length=500, blank=True, default="")
    reel_rate = models.FloatField(null=True, blank=True)
    reel_ratio = models.CharField(max_length=40, blank=True, default="")
    screens_ratio = models.CharField(max_length=40, blank=True, default="")
    screens = models.JSONField(default=list, blank=True)
    extra = models.JSONField(default=dict, blank=True)
    sort_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["sort_order", "name"]

    def __str__(self):
        return self.name


class Service(models.Model):
    """Service offering shown on Services / home."""

    slug = models.SlugField(max_length=80, unique=True)
    num = models.CharField(max_length=10, blank=True, default="")
    title = models.CharField(max_length=200)
    line = models.CharField(max_length=300, blank=True, default="")
    text = models.TextField(blank=True, default="")
    points = models.JSONField(default=list, blank=True)
    proof = models.CharField(max_length=80, blank=True, default="")
    image = models.CharField(max_length=300, blank=True, default="")
    url = models.CharField(max_length=300, blank=True, default="")
    phone = models.BooleanField(default=False)
    sort_order = models.PositiveIntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["sort_order", "title"]

    def __str__(self):
        return self.title


class SiteSettings(models.Model):
    """Singleton site-wide settings (contact, social, CEO)."""

    email = models.EmailField(blank=True, default="")
    phone = models.CharField(max_length=40, blank=True, default="")
    address = models.CharField(max_length=300, blank=True, default="")
    maps_url = models.URLField(blank=True, default="")
    tagline = models.CharField(max_length=300, blank=True, default="")
    facebook_url = models.URLField(blank=True, default="")
    twitter_url = models.URLField(blank=True, default="")
    linkedin_url = models.URLField(blank=True, default="")
    instagram_url = models.URLField(blank=True, default="")
    ceo_name = models.CharField(max_length=200, blank=True, default="")
    ceo_role = models.CharField(max_length=200, blank=True, default="")
    ceo_image = models.CharField(max_length=300, blank=True, default="")
    ceo_quote = models.TextField(blank=True, default="")
    ceo_body = models.TextField(blank=True, default="")
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Site settings"
        verbose_name_plural = "Site settings"

    def __str__(self):
        return "Site settings"

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    @classmethod
    def load(cls):
        obj, _ = cls.objects.get_or_create(pk=1)
        return obj


class ContentBlock(models.Model):
    """JSON content sections: industries, process, principles, strengths, difference."""

    key = models.SlugField(max_length=80, unique=True)
    title = models.CharField(max_length=200, blank=True, default="")
    payload = models.JSONField(default=list, blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["key"]

    def __str__(self):
        return self.key
