from django.contrib.auth import get_user_model
from django.core import mail
from django.core.cache import cache
from django.test import override_settings
from django.core.files.uploadedfile import SimpleUploadedFile
from django.urls import reverse
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.test import APITestCase

from .models import Career, ContactLead, JobApplication


class CareerAPITests(APITestCase):
    def setUp(self):
        self.job = Career.objects.create(
            designation="Engineer",
            department="Engineering",
            work_mode=["Remote"],
            is_active=True,
        )
        Career.objects.create(
            designation="Hidden",
            is_active=False,
        )
        self.user = get_user_model().objects.create_user("editor", password="pass")
        self.token = Token.objects.create(user=self.user)

    def test_list_returns_active_array(self):
        url = reverse("career-list")
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIsInstance(response.data, list)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]["designation"], "Engineer")

    def test_create_career(self):
        url = reverse("career-list")
        payload = {
            "designation": "Designer",
            "department": "Design",
            "work_mode": "Hybrid, Onsite",
            "vacancies": 2,
        }
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {self.token.key}")
        response = self.client.post(url, payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data["work_mode"], ["Hybrid", "Onsite"])

    def test_create_career_requires_auth(self):
        url = reverse("career-list")
        response = self.client.post(url, {"designation": "X"}, format="json")
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)


class JobApplicationAPITests(APITestCase):
    def setUp(self):
        self.job = Career.objects.create(designation="Engineer", is_active=True)

    def test_submit_application(self):
        url = reverse("jobapplication-list")
        resume = SimpleUploadedFile(
            "cv.pdf",
            b"%PDF-1.4 fake",
            content_type="application/pdf",
        )
        payload = {
            "job": self.job.id,
            "full_name": "Jane Doe",
            "email": "jane@example.com",
            "phone": "+911234567890",
            "experience": "3 years",
            "cover_letter": "Hello",
            "resume": resume,
        }
        response = self.client.post(url, payload, format="multipart")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(JobApplication.objects.count(), 1)


class ContactAPITests(APITestCase):
    def test_create_lead(self):
        url = reverse("contact-list")
        payload = {
            "type": "contact",
            "name": "Alex",
            "email": "alex@example.com",
            "company": "Acme",
            "source": "search",
            "message": "Need a website",
        }
        response = self.client.post(url, payload, format="json")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(ContactLead.objects.count(), 1)


@override_settings(
    CAREERS_EMAIL_TO=["careers@example.com"],
    EMAIL_BACKEND="django.core.mail.backends.locmem.EmailBackend",
)
class CareerApplicationAPITests(APITestCase):
    def setUp(self):
        cache.clear()
        self.url = reverse("careers-apply")

    def payload(self, **overrides):
        data = {
            "full_name": "Jane Doe",
            "email": "jane@example.com",
            "phone": "+91 98765 43210",
            "position": "Web applications",
            "experience": "3-5 years",
            "portfolio_url": "https://example.com/jane",
            "introduction": "I build React and Node.js products and would love to talk.",
            "consent": "true",
            "resume": SimpleUploadedFile("cv.pdf", b"%PDF-1.4 resume", content_type="application/pdf"),
        }
        data.update(overrides)
        return data

    def test_valid_application_is_emailed_not_stored(self):
        response = self.client.post(self.url, self.payload(), format="multipart")
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(len(mail.outbox), 1)
        sent = mail.outbox[0]
        self.assertEqual(sent.to, ["careers@example.com"])
        self.assertEqual(sent.reply_to, ["jane@example.com"])
        self.assertEqual(sent.attachments[0][0], "cv.pdf")
        self.assertEqual(ContactLead.objects.filter(type="careers").count(), 1)
        self.assertEqual(JobApplication.objects.count(), 0)

    def test_rejects_wrong_extension(self):
        bad = SimpleUploadedFile("cv.exe", b"MZ....", content_type="application/octet-stream")
        response = self.client.post(self.url, self.payload(resume=bad), format="multipart")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("resume", response.data)
        self.assertEqual(len(mail.outbox), 0)

    def test_rejects_disguised_file(self):
        fake = SimpleUploadedFile("cv.pdf", b"not really a pdf", content_type="application/pdf")
        response = self.client.post(self.url, self.payload(resume=fake), format="multipart")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("resume", response.data)

    def test_rejects_large_file(self):
        big = SimpleUploadedFile("cv.pdf", b"%PDF" + b"0" * (5 * 1024 * 1024), content_type="application/pdf")
        response = self.client.post(self.url, self.payload(resume=big), format="multipart")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn("resume", response.data)

    def test_requires_fields(self):
        response = self.client.post(self.url, {}, format="multipart")
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        for field in ("full_name", "email", "phone", "position", "experience", "introduction", "resume"):
            self.assertIn(field, response.data)

    @override_settings(CAREERS_EMAIL_TO=[])
    def test_not_configured_returns_503(self):
        response = self.client.post(self.url, self.payload(), format="multipart")
        self.assertEqual(response.status_code, status.HTTP_503_SERVICE_UNAVAILABLE)
        self.assertEqual(response.data["code"], "not_configured")
        self.assertEqual(len(mail.outbox), 0)
