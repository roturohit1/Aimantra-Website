from rest_framework import serializers

from .models import (
    Career,
    ContactLead,
    ContentBlock,
    JobApplication,
    Project,
    Service,
    SiteSettings,
)


class CareerSerializer(serializers.ModelSerializer):
    work_mode = serializers.JSONField(required=False)
    designation = serializers.CharField(max_length=200, required=True)
    vacancies = serializers.IntegerField(required=False, min_value=1, default=1)

    class Meta:
        model = Career
        fields = [
            "id",
            "designation",
            "department",
            "employment_type",
            "work_mode",
            "location",
            "salary",
            "experience_required",
            "vacancies",
            "description",
            "is_active",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "created_at", "updated_at"]
        extra_kwargs = {
            "department": {"required": False, "allow_blank": True},
            "employment_type": {"required": False, "allow_blank": True},
            "location": {"required": False, "allow_blank": True},
            "salary": {"required": False, "allow_blank": True},
            "experience_required": {"required": False, "allow_blank": True},
            "description": {"required": False, "allow_blank": True},
            "is_active": {"required": False},
        }

    def validate_work_mode(self, value):
        if value in (None, ""):
            return []
        if isinstance(value, str):
            return [part.strip() for part in value.split(",") if part.strip()]
        if isinstance(value, list):
            return [str(item).strip() for item in value if str(item).strip()]
        raise serializers.ValidationError(
            "work_mode must be a list or comma-separated string."
        )

    def create(self, validated_data):
        validated_data.setdefault("work_mode", [])
        validated_data.setdefault("is_active", True)
        validated_data.setdefault("vacancies", 1)
        return super().create(validated_data)


class JobApplicationSerializer(serializers.ModelSerializer):
    job = serializers.PrimaryKeyRelatedField(queryset=Career.objects.all())
    job_title = serializers.CharField(source="job.designation", read_only=True)
    full_name = serializers.CharField(max_length=200, required=True)
    email = serializers.EmailField(required=True)
    phone = serializers.CharField(max_length=40, required=True)
    experience = serializers.CharField(
        max_length=120, required=False, allow_blank=True, default=""
    )
    cover_letter = serializers.CharField(required=False, allow_blank=True, default="")
    resume = serializers.FileField(required=True)

    class Meta:
        model = JobApplication
        fields = [
            "id",
            "job",
            "job_title",
            "full_name",
            "email",
            "phone",
            "experience",
            "cover_letter",
            "resume",
            "created_at",
        ]
        read_only_fields = ["id", "created_at", "job_title"]

    def validate_job(self, job):
        if not job.is_active:
            raise serializers.ValidationError(
                "This role is no longer accepting applications."
            )
        return job

    def validate_resume(self, resume):
        name = (resume.name or "").lower()
        if not name.endswith((".pdf", ".doc", ".docx")):
            raise serializers.ValidationError(
                "Resume must be a PDF, DOC, or DOCX file."
            )
        return resume


CONTACT_MIN_FILL_MS = 3000


class ContactLeadSerializer(serializers.ModelSerializer):
    type = serializers.CharField(max_length=40, required=False, default="contact")
    name = serializers.CharField(max_length=200, required=True)
    email = serializers.EmailField(required=True)
    company = serializers.CharField(
        max_length=200, required=False, allow_blank=True, default=""
    )
    source = serializers.CharField(
        max_length=120, required=False, allow_blank=True, default=""
    )
    message = serializers.CharField(required=True, allow_blank=False)
    # Spam checks sent by the website forms. Write-only: validated, never stored.
    website = serializers.CharField(
        required=False, allow_blank=True, default="", write_only=True
    )
    elapsed_ms = serializers.IntegerField(
        required=False, allow_null=True, default=None, write_only=True
    )

    class Meta:
        model = ContactLead
        fields = [
            "id",
            "type",
            "name",
            "email",
            "company",
            "source",
            "message",
            "created_at",
            "website",
            "elapsed_ms",
        ]
        read_only_fields = ["id", "created_at"]

    def validate_website(self, value):
        # Honeypot: the field is hidden from people, so any value means a bot.
        if value:
            raise serializers.ValidationError("This submission was rejected.")
        return value

    def validate_elapsed_ms(self, value):
        # A person can't complete the contact form in under 3 seconds.
        if value is not None and value < CONTACT_MIN_FILL_MS:
            raise serializers.ValidationError("The form was submitted too quickly.")
        return value

    def create(self, validated_data):
        validated_data.pop("website", None)
        validated_data.pop("elapsed_ms", None)
        return super().create(validated_data)


class ProjectSerializer(serializers.ModelSerializer):
    """Public shape uses `id` as the slug for frontend compatibility."""

    id = serializers.CharField(source="slug")
    caseStudy = serializers.CharField(
        source="case_study", required=False, allow_blank=True, default=""
    )
    mobileAlt = serializers.CharField(
        source="mobile_alt", required=False, allow_blank=True, default=""
    )
    reelRate = serializers.FloatField(
        source="reel_rate", required=False, allow_null=True
    )
    reelRatio = serializers.CharField(
        source="reel_ratio", required=False, allow_blank=True, default=""
    )
    screensRatio = serializers.CharField(
        source="screens_ratio", required=False, allow_blank=True, default=""
    )

    class Meta:
        model = Project
        fields = [
            "pk",
            "id",
            "name",
            "short",
            "sector",
            "type",
            "year",
            "summary",
            "built",
            "services",
            "note",
            "url",
            "host",
            "caseStudy",
            "desktop",
            "mobile",
            "reel",
            "poster",
            "workflow",
            "alt",
            "mobileAlt",
            "caption",
            "reelRate",
            "reelRatio",
            "screensRatio",
            "screens",
            "extra",
            "sort_order",
            "is_active",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["pk", "created_at", "updated_at"]

    def create(self, validated_data):
        validated_data.setdefault("built", [])
        validated_data.setdefault("services", [])
        validated_data.setdefault("screens", [])
        validated_data.setdefault("extra", {})
        return super().create(validated_data)


class ServiceSerializer(serializers.ModelSerializer):
    id = serializers.CharField(source="slug")

    class Meta:
        model = Service
        fields = [
            "pk",
            "id",
            "num",
            "title",
            "line",
            "text",
            "points",
            "proof",
            "image",
            "url",
            "phone",
            "sort_order",
            "is_active",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["pk", "created_at", "updated_at"]

    def create(self, validated_data):
        validated_data.setdefault("points", [])
        return super().create(validated_data)


class SiteSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSettings
        fields = [
            "email",
            "phone",
            "address",
            "maps_url",
            "tagline",
            "facebook_url",
            "twitter_url",
            "linkedin_url",
            "instagram_url",
            "ceo_name",
            "ceo_role",
            "ceo_image",
            "ceo_quote",
            "ceo_body",
            "updated_at",
        ]
        read_only_fields = ["updated_at"]


class ContentBlockSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContentBlock
        fields = ["id", "key", "title", "payload", "updated_at"]
        read_only_fields = ["id", "updated_at"]
        extra_kwargs = {"key": {"validators": []}}


# --- General careers application (no specific role) -------------------------

RESUME_MAX_BYTES = 5 * 1024 * 1024
RESUME_TYPES = {
    "pdf": ({"application/pdf"}, (b"%PDF",)),
    "doc": ({"application/msword"}, (b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1",)),
    "docx": (
        {"application/vnd.openxmlformats-officedocument.wordprocessingml.document"},
        (b"PK\x03\x04",),
    ),
}
GENERIC_CONTENT_TYPES = {"", "application/octet-stream"}


class CareerApplicationSerializer(serializers.Serializer):
    full_name = serializers.CharField(max_length=200, trim_whitespace=True)
    email = serializers.EmailField(max_length=254)
    phone = serializers.RegexField(
        r"^[0-9+()\-\s.]{7,20}$",
        max_length=20,
        error_messages={"invalid": "Enter a valid phone number."},
    )
    position = serializers.CharField(max_length=160)
    experience = serializers.CharField(max_length=60)
    portfolio_url = serializers.URLField(
        max_length=300, required=False, allow_blank=True, default=""
    )
    introduction = serializers.CharField(min_length=30, max_length=2000)
    resume = serializers.FileField()
    consent = serializers.BooleanField()
    website = serializers.CharField(required=False, allow_blank=True, default="")

    def validate_consent(self, value):
        if not value:
            raise serializers.ValidationError(
                "Please confirm we may use your details for this application."
            )
        return value

    def validate_website(self, value):
        if value:
            raise serializers.ValidationError("Invalid submission.")
        return value

    def validate_resume(self, resume):
        name = (resume.name or "").lower()
        ext = name.rsplit(".", 1)[-1] if "." in name else ""
        if ext not in RESUME_TYPES:
            raise serializers.ValidationError("Resume must be a PDF, DOC or DOCX file.")
        if resume.size > RESUME_MAX_BYTES:
            raise serializers.ValidationError("Resume must be 5 MB or smaller.")
        if resume.size == 0:
            raise serializers.ValidationError("The resume file is empty.")
        types, magics = RESUME_TYPES[ext]
        content_type = (getattr(resume, "content_type", "") or "").lower()
        if content_type not in types and content_type not in GENERIC_CONTENT_TYPES:
            raise serializers.ValidationError("Resume must be a PDF, DOC or DOCX file.")
        head = resume.read(8)
        resume.seek(0)
        if not any(head.startswith(m) for m in magics):
            raise serializers.ValidationError(
                "The file doesn't look like a valid PDF, DOC or DOCX document."
            )
        return resume
