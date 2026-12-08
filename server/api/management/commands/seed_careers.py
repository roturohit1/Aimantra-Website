from django.core.management.base import BaseCommand

from api.models import Career

SEED_JOBS = [
    {
        "designation": "Senior AI/ML Engineer",
        "location": "Remote / India",
        "salary": "₹25L - ₹40L PA",
        "description": (
            "Lead development of cutting-edge AI models and production-grade ML systems. "
            "Experience with LLMs, PyTorch, and cloud infrastructure required."
        ),
        "department": "Engineering",
        "employment_type": "Full-time",
        "work_mode": ["Remote"],
        "experience_required": "5+ years",
        "vacancies": 2,
    },
    {
        "designation": "Full Stack Developer",
        "location": "Bangalore, India",
        "salary": "₹15L - ₹25L PA",
        "description": (
            "Build responsive web applications and scalable backend services. "
            "Strong expertise in React, Node.js, and PostgreSQL required."
        ),
        "department": "Engineering",
        "employment_type": "Full-time",
        "work_mode": ["Hybrid"],
        "experience_required": "3+ years",
        "vacancies": 3,
    },
    {
        "designation": "Product Manager - AI Products",
        "location": "Mumbai, India",
        "salary": "₹20L - ₹35L PA",
        "description": (
            "Drive product strategy for our AI product suite. "
            "Need experience in B2B SaaS and understanding of ML workflows."
        ),
        "department": "Product",
        "employment_type": "Full-time",
        "work_mode": ["Hybrid"],
        "experience_required": "4+ years",
        "vacancies": 1,
    },
    {
        "designation": "DevOps Engineer",
        "location": "Remote / India",
        "salary": "₹18L - ₹30L PA",
        "description": (
            "Manage cloud infrastructure and CI/CD pipelines. "
            "Expertise in AWS, Kubernetes, and Terraform required."
        ),
        "department": "Engineering",
        "employment_type": "Full-time",
        "work_mode": ["Remote"],
        "experience_required": "3+ years",
        "vacancies": 2,
    },
    {
        "designation": "UI/UX Designer",
        "location": "Bangalore, India",
        "salary": "₹12L - ₹20L PA",
        "description": (
            "Design beautiful and intuitive interfaces for AI products. "
            "Strong portfolio in web applications required."
        ),
        "department": "Design",
        "employment_type": "Full-time",
        "work_mode": ["Hybrid"],
        "experience_required": "2+ years",
        "vacancies": 1,
    },
]


class Command(BaseCommand):
    help = "Seed sample career listings used by the website Careers page."

    def add_arguments(self, parser):
        parser.add_argument(
            "--clear",
            action="store_true",
            help="Remove existing careers before seeding.",
        )

    def handle(self, *args, **options):
        if options["clear"]:
            deleted, _ = Career.objects.all().delete()
            self.stdout.write(self.style.WARNING(f"Cleared {deleted} career row(s)."))

        created = 0
        for job in SEED_JOBS:
            obj, was_created = Career.objects.get_or_create(
                designation=job["designation"],
                defaults={**job, "is_active": True},
            )
            if was_created:
                created += 1
            else:
                for key, value in job.items():
                    setattr(obj, key, value)
                obj.is_active = True
                obj.save()

        self.stdout.write(
            self.style.SUCCESS(
                f"Seed complete. Created {created} new role(s); "
                f"{Career.objects.filter(is_active=True).count()} active total."
            )
        )
