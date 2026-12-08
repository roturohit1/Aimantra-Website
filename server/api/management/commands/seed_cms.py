from django.core.management.base import BaseCommand

from api.models import ContentBlock, Project, Service, SiteSettings

W = lambda name: f"/work/{name}"

PROJECTS = [
    {
        "slug": "ayurmuni",
        "name": "AyurMuni",
        "sector": "Healthcare & wellness",
        "type": "Consumer platform · Web + mobile",
        "year": "Live",
        "summary": "An Ayurveda platform where people consult verified MD Ayurveda doctors online, understand their Prakriti, and follow personalised diet, yoga and care plans.",
        "built": [
            "Online doctor consultations",
            "Prakriti (body-type) assessment",
            "Health-concern discovery",
            "Care-plan packages",
            "Diet and yoga programmes",
            "Medicines and products catalogue",
        ],
        "services": ["Website", "Web application", "Mobile experience"],
        "url": "https://www.ayurmuni.com/",
        "host": "ayurmuni.com",
        "desktop": W("ayurmuni-desktop.webp"),
        "mobile": W("ayurmuni-mobile.webp"),
        "reel": W("reel-ayurmuni.mp4"),
        "poster": W("reel-ayurmuni.webp"),
        "alt": "AyurMuni home page: personalised Ayurvedic care with MD Ayurveda doctors",
        "mobile_alt": "AyurMuni on a phone: consultations and health concerns",
        "sort_order": 0,
    },
    {
        "slug": "consultai",
        "name": "Consult AI",
        "sector": "Infrastructure & civil engineering",
        "type": "AI platform · Web application",
        "year": "Live",
        "summary": "A tender-intelligence workspace for infrastructure contractors and consultants. It surfaces relevant civil tenders, extracts RFP criteria and supports bid or no-bid decisions, with engineers reviewing what the AI extracts.",
        "built": [
            "Tender discovery and filtering",
            "Instant RFP criteria extraction",
            "Bid documentation and costing",
            "Value-engineering requests",
            "Bid analytics and insights",
        ],
        "services": ["Web application", "Applied AI"],
        "note": "A CivilMantra product",
        "url": "https://civilmantra.consult-ai.in/",
        "host": "civilmantra.consult-ai.in",
        "desktop": W("consultai-desktop.webp"),
        "mobile": W("consultai-mobile.webp"),
        "reel": W("reel-consultai.mp4"),
        "poster": W("reel-consultai.webp"),
        "workflow": "/about/consultai-workflow.webp",
        "alt": "Consult AI landing page: find, evaluate and win the right civil tenders",
        "mobile_alt": "Consult AI on a phone",
        "sort_order": 1,
    },
    {
        "slug": "hrms",
        "name": "CIPL HRMS",
        "short": "CIPL HRMS",
        "sector": "HR & workforce",
        "type": "Enterprise portal · Custom software",
        "year": "Live",
        "summary": "Employee records, attendance, leave and payroll workflows in one secure system for the CIPL team.",
        "built": [
            "Employee records",
            "Attendance",
            "Leave workflows",
            "Payroll workflows",
            "Role-based access",
        ],
        "services": ["Custom software", "Web application"],
        "url": "https://cipl.aimantrahrms.com/",
        "host": "cipl.aimantrahrms.com",
        "case_study": "/projects/hrms",
        "desktop": W("hrms-desktop.webp"),
        "mobile": W("hrms-mobile.webp"),
        "alt": "CIPL HRMS sign-in screen",
        "mobile_alt": "CIPL HRMS sign-in on a phone",
        "sort_order": 2,
    },
    {
        "slug": "bd",
        "name": "Business Development Portal",
        "short": "BD Portal",
        "sector": "Business development & bidding",
        "type": "Enterprise portal · Custom software",
        "year": "Live",
        "summary": "A tender-management workspace. Search Tender gathers central, state and other portal links such as eProcure, Defence and IREPS, with last-opened tracking. The Tender Dashboard follows the pipeline from New Tenders to Finalized, Bid Prep, Submitted, Tech Open and Financial, with conversion stats, sector and tender-type views, a trend chart and an EMD tracker.",
        "built": [
            "Last-opened tender tracking",
            "Pipeline from New Tenders to Financial",
            "Conversion stats and trend chart",
            "Sector and tender-type distribution",
            "EMD tracker",
        ],
        "services": ["Custom software", "Web application"],
        "url": "https://businessdevelopment.aimantra.co/",
        "host": "businessdevelopment.aimantra.co",
        "desktop": W("bd-tender-dashboard.png"),
        "mobile": W("bd-mobile.webp"),
        "reel": W("reel-bd.mp4"),
        "poster": W("reel-bd.webp"),
        "reel_rate": 0.65,
        "reel_ratio": "1355 / 586",
        "screens_ratio": "1355 / 586",
        "screens": [
            {
                "src": W("bd-tender-dashboard.png"),
                "alt": "Tender Dashboard",
                "ratio": "1355 / 586",
                "label": "Tender Dashboard",
            },
            {
                "src": W("bd-search-tender.png"),
                "alt": "Search Tender page",
                "ratio": "1358 / 512",
                "label": "Search Tender",
            },
        ],
        "alt": "Business Development Portal Tender Dashboard, recorded from the live site",
        "mobile_alt": "Business Development Portal sign-in on a phone",
        "caption": "Recorded from the live Business Development Portal Tender Dashboard.",
        "sort_order": 3,
    },
    {
        "slug": "dpr",
        "name": "DPR Portal",
        "short": "DPR Portal",
        "sector": "Project reporting",
        "type": "Enterprise portal · Custom software",
        "year": "Live",
        "summary": "A project-reporting portal for infrastructure work across railways, highways and ropeways.",
        "built": [
            "Dashboard with project status, budget and payments",
            "Overall portfolio progress",
            "Status distribution and sector budget split",
            "Railways project details and section details",
            "Letters register with filters",
        ],
        "services": ["Custom software", "Web application"],
        "url": "https://www.dpr.aimantra.co/",
        "host": "dpr.aimantra.co",
        "desktop": W("dpr-project-dashboard.png"),
        "screens_ratio": "1485 / 672",
        "screens": [
            {
                "src": W("dpr-project-dashboard.png"),
                "alt": "DPR Portal dashboard",
                "ratio": "1485 / 672",
                "label": "Dashboard",
            },
            {
                "src": W("dpr-railways-project-details.png"),
                "alt": "Railways Project Details",
                "ratio": "1513 / 672",
                "label": "Railways Project Details",
                "tab": "Railways Projects",
            },
            {
                "src": W("dpr-letters-register.png"),
                "alt": "Letters Register",
                "ratio": "1485 / 672",
                "label": "Letters Register",
            },
        ],
        "alt": "DPR Portal dashboard showing project status, budget and payments",
        "sort_order": 4,
    },
]

SERVICES = [
    {
        "slug": "sv-web",
        "num": "01",
        "title": "Website Development",
        "line": "Websites that explain you in seconds, then ask for the next step.",
        "text": "Fast, search-friendly, mobile-first websites with a clear story and a clear next step.",
        "points": [
            "Company and brand websites",
            "Product and landing pages",
            "Content you can update yourself",
            "Performance and SEO foundations",
        ],
        "proof": "ayurmuni",
        "image": "/work/ayurmuni-desktop.webp",
        "url": "ayurmuni.com",
        "sort_order": 0,
    },
    {
        "slug": "sv-apps",
        "num": "02",
        "title": "Web Application Development",
        "line": "The platforms your team and customers sign into every day.",
        "text": "Browser products with accounts, roles, workflows and dashboards.",
        "points": [
            "Role-based portals",
            "Dashboards and reporting",
            "Workflows and approvals",
            "APIs and integrations",
        ],
        "proof": "consultai",
        "image": "/work/consultai-desktop.webp",
        "url": "civilmantra.consult-ai.in",
        "sort_order": 1,
    },
    {
        "slug": "sv-mobile",
        "num": "03",
        "title": "Mobile App Development",
        "line": "Your service, sized for a hand and a moving connection.",
        "text": "Android and iOS experiences designed for thumbs, short sessions and uneven networks.",
        "points": [
            "Customer-facing apps",
            "Field and employee apps",
            "Booking and consultation flows",
            "Notifications and offline support",
        ],
        "proof": "ayurmuni",
        "image": "/work/ayurmuni-mobile.webp",
        "phone": True,
        "sort_order": 2,
    },
    {
        "slug": "sv-software",
        "num": "04",
        "title": "Custom Software Development",
        "line": "When nothing off the shelf fits, we build the thing that does.",
        "text": "HR, operations, reporting and internal tools shaped around how your team already works.",
        "points": [
            "HR, attendance and payroll",
            "Bid and pipeline management",
            "Project and progress reporting",
            "Data migration and integration",
        ],
        "proof": "bd",
        "image": "/work/bd-desktop.webp",
        "url": "businessdevelopment.aimantra.co",
        "sort_order": 3,
    },
]

BLOCKS = {
    "industries": [
        {
            "id": "health",
            "name": "Healthcare & wellness",
            "text": "Online consultations, Prakriti assessments and care plans for an Ayurveda platform.",
            "evidence": "AyurMuni",
            "projectId": "ayurmuni",
            "image": "/work/ayurmuni-mobile.webp",
            "position": "center 18%",
        },
        {
            "id": "infra",
            "name": "Infrastructure & civil engineering",
            "text": "Tender intelligence for contractors and consultants, and daily project reporting.",
            "evidence": "Consult AI · DPR Portal",
            "projectId": "consultai",
            "image": "/work/consultai-mobile.webp",
            "position": "center 10%",
        },
        {
            "id": "hr",
            "name": "HR & workforce",
            "text": "Employee records, attendance, leave and payroll for an enterprise team.",
            "evidence": "CIPL HRMS",
            "projectId": "hrms",
            "image": "/work/hrms-mobile.webp",
            "position": "center 30%",
        },
        {
            "id": "bd",
            "name": "Business development & bidding",
            "text": "Every bid tracked from tender notice to final submission.",
            "evidence": "BD Portal",
            "projectId": "bd",
            "image": "/work/bd-mobile.webp",
            "position": "center 0%",
        },
    ],
    "process": [
        {
            "id": "understand",
            "num": "01",
            "title": "Understand",
            "verb": "We listen first.",
            "text": "We sit with the people who will use the software, map how the work happens today, and agree on what success looks like.",
            "outputs": ["Requirement map", "Scope and priorities", "Estimate and timeline"],
        },
        {
            "id": "design",
            "num": "02",
            "title": "Design",
            "verb": "Flows first, then screens.",
            "text": "You click through realistic prototypes before production code is written.",
            "outputs": ["User flows", "Wireframes", "Clickable prototype"],
        },
        {
            "id": "develop",
            "num": "03",
            "title": "Develop",
            "verb": "Short, visible cycles.",
            "text": "Regular demos on a staging environment.",
            "outputs": ["Iteration demos", "Staging environment", "Clean, documented code"],
        },
        {
            "id": "test",
            "num": "04",
            "title": "Test",
            "verb": "Proven before it's public.",
            "text": "Functional, device and edge-case testing, plus acceptance testing.",
            "outputs": ["QA across devices", "User acceptance testing", "Performance and security checks"],
        },
        {
            "id": "deliver",
            "num": "05",
            "title": "Deliver",
            "verb": "Launch is the beginning.",
            "text": "Deployment, handover and onboarding, then improvements guided by real use.",
            "outputs": ["Deployment", "Team onboarding", "Support and improvements"],
        },
    ],
    "principles": [
        {
            "num": "01",
            "title": "Problem before pixels.",
            "text": "We don't open a design tool until we can explain your problem in your own words.",
        },
        {
            "num": "02",
            "title": "Simple is engineered.",
            "text": "Clean interfaces take more work, not less.",
        },
        {
            "num": "03",
            "title": "Technology earns its place.",
            "text": "AI, automation and new frameworks go in where they save someone real time.",
        },
        {
            "num": "04",
            "title": "Built to be lived with.",
            "text": "Readable code, sensible architecture and tested releases.",
        },
    ],
    "strengths": [
        {
            "title": "Quality-focused development",
            "text": "Code that is reviewed, tested and structured to be maintained.",
            "proof": "Our internal portals ship with role-based access.",
        },
        {
            "title": "Modern technology, chosen for the problem",
            "text": "React, Node.js, Python, Flutter, cloud and applied AI.",
            "proof": "Consult AI uses AI to extract eligibility criteria from tender documents.",
        },
        {
            "title": "Creative problem-solving",
            "text": "When a process doesn't fit a template, we design software that fits the process.",
            "proof": "AyurMuni turns Ayurveda's Prakriti framework into a guided online assessment.",
        },
        {
            "title": "Business-oriented thinking",
            "text": "We judge our work by hours saved, decisions made faster and customers served better.",
            "proof": "The BD Portal mirrors the real bid lifecycle.",
        },
    ],
    "difference": [
        {
            "id": "process",
            "topic": "The brief",
            "market": "Template software that asks your team to change how the work gets done.",
            "ours": "We learn the people, paperwork and decisions first, then build around that reality.",
        },
        {
            "id": "demo",
            "topic": "What you see",
            "market": "Polished demos and feature lists that struggle once real users arrive.",
            "ours": "Live products you can sign into — built to be maintained, extended and lived with.",
        },
        {
            "id": "tech",
            "topic": "Technology",
            "market": "A fashionable stack sold as innovation, whether or not it fits the job.",
            "ours": "React, AI and cloud only where they remove a real task — never as decoration.",
        },
        {
            "id": "outcome",
            "topic": "How we judge it",
            "market": "Success measured in screens shipped and buzzwords on a slide.",
            "ours": "Hours saved, decisions made faster, customers served better.",
        },
        {
            "id": "after",
            "topic": "After launch",
            "market": "Handover, then silence — until the next change request invoice.",
            "ours": "Launch is the beginning: onboarding, support and improvements guided by real use.",
        },
    ],
}


class Command(BaseCommand):
    help = "Seed projects, services, site settings and content blocks from current site copy."

    def handle(self, *args, **options):
        for data in PROJECTS:
            Project.objects.update_or_create(slug=data["slug"], defaults={**data, "is_active": True})
        self.stdout.write(self.style.SUCCESS(f"Projects: {Project.objects.count()}"))

        for data in SERVICES:
            Service.objects.update_or_create(slug=data["slug"], defaults={**data, "is_active": True})
        self.stdout.write(self.style.SUCCESS(f"Services: {Service.objects.count()}"))

        settings = SiteSettings.load()
        settings.email = settings.email or "info@aimantrahrms.com"
        settings.phone = settings.phone or "+91 98765 43210"
        settings.address = settings.address or "Gurugram, Haryana, India"
        settings.maps_url = settings.maps_url or (
            "https://www.google.com/maps/search/?api=1&query=Gurugram%2C+Haryana%2C+India"
        )
        settings.tagline = settings.tagline or "Unleashing innovation, beyond imagination."
        settings.ceo_name = settings.ceo_name or "Susheel Bhardwaj"
        settings.ceo_role = settings.ceo_role or "Founder & CMD"
        settings.ceo_image = settings.ceo_image or "/leadership/ceo.jpg"
        settings.ceo_quote = settings.ceo_quote or (
            "Intelligent platforms, automation systems and scalable products, designed with care and built to scale."
        )
        settings.ceo_body = settings.ceo_body or (
            "From Gurugram, AiMantra helps startups and enterprises turn ambitious ideas into products that ship."
        )
        settings.save()
        self.stdout.write(self.style.SUCCESS("Site settings ready"))

        for key, payload in BLOCKS.items():
            ContentBlock.objects.update_or_create(
                key=key,
                defaults={"title": key.replace("-", " ").title(), "payload": payload},
            )
        self.stdout.write(self.style.SUCCESS(f"Content blocks: {ContentBlock.objects.count()}"))
