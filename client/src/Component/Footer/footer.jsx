import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Link } from "../../navigation";
import { useCmsSite } from "../../data/cms";
import { Arrow } from "../../ui/kit";
import "./footer.css";

const GROUPS = [
  {
    label: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Services", to: "/services" },
      { label: "Projects", to: "/projects" },
      { label: "Career", to: "/career" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    label: "Services",
    links: [
      { label: "Website Development", to: "/services#sv-web" },
      { label: "Web Applications", to: "/services#sv-apps" },
      { label: "Mobile Apps", to: "/services#sv-mobile" },
      { label: "Custom Software", to: "/services#sv-software" },
    ],
  },
  {
    label: "Work",
    links: [
      { label: "AyurMuni", to: "/projects#ayurmuni" },
      { label: "Consult AI", to: "/projects#consultai" },
      { label: "CIPL HRMS", to: "/projects/hrms" },
      { label: "BD Portal", to: "/projects#bd" },
      { label: "DPR Portal", to: "/projects#dpr" },
    ],
  },
];

const LEGAL = [
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms of Service", to: "/terms" },
  { label: "Cookie Policy", to: "/cookies" },
];

const pub = process.env.PUBLIC_URL || "";

export default function Footer() {
  const site = useCmsSite();
  const SOCIAL = site.social || {};
  const SOCIALS = [
    { Icon: Linkedin, href: SOCIAL.linkedin, label: "LinkedIn" },
    { Icon: Twitter, href: SOCIAL.twitter, label: "Twitter" },
    { Icon: Instagram, href: SOCIAL.instagram, label: "Instagram" },
    { Icon: Facebook, href: SOCIAL.facebook, label: "Facebook" },
  ].filter((s) => s.href);

  return (
    <footer className="footer tone-deep grain" data-tone="dark">
      <div className="wrap footer__inner">
        <Link to="/" className="footer__logo" aria-label="AiMantra, home">
          <picture>
            <source type="image/webp" srcSet={`${pub}/logo-horizontal.webp`} />
            <img
              src={`${pub}/logo-horizontal.png`}
              alt="AiMantra"
              width="1037"
              height="193"
              decoding="async"
            />
          </picture>
        </Link>
        <div className="footer__cols">
          {GROUPS.map((group) => (
            <nav key={group.label} aria-label={group.label}>
              <h2 className="footer__h">{group.label}</h2>
              <ul>
                {group.links.map((l) => (
                  <li key={l.label}>
                    <Link className="ulink" to={l.to}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="footer__cta">
            <h2 className="footer__h">Start a project</h2>
            <p>Bring us the problem. We'll bring the software.</p>
            <Link className="btn btn--sm" to="/contact">
              Get a free proposal <Arrow size={15} />
            </Link>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} AiMantra. <span className="footer__tag">{site.tagline}</span>
          </p>
          <nav aria-label="Legal" className="footer__legal">
            {LEGAL.map((l) => (
              <Link key={l.to} to={l.to} className="ulink">
                {l.label}
              </Link>
            ))}
          </nav>
          {SOCIALS.length > 0 && (
            <div className="footer__social">
              {SOCIALS.map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}
