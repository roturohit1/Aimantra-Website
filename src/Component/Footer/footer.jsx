import React, { useState, useRef } from "react";
import { useNavigate } from "../../navigation";
import { motion } from "framer-motion";
import {
  Mail, Phone, MapPin,
  Facebook, Twitter, Linkedin, Instagram,
} from "lucide-react";
import logo from "../../assets/logo.png";
import { SITE, SOCIAL } from "../../config";

const navGroups = [
  {
    label: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Services", to: "/services" },
      { label: "Career",   to: "/career" },
      { label: "Contact",  to: "/contact" },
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
    label: "Products",
    links: [
      { label: "HRMS",          to: "/projects/hrms" },
      { label: "CSMS",          to: "/projects" },
      { label: "BD Dashboard",  to: "/projects" },
      { label: "Timesheet",     to: "/projects" },
    ],
  },
];

const legalLinks = [
  { label: "Privacy Policy",   to: "/privacy" },
  { label: "Terms of Service", to: "/terms" },
  { label: "Cookie Policy",    to: "/cookies" },
];

// Only networks with a configured URL are shown (see src/config.js / .env).
const socialLinks = [
  { Icon: Facebook,  href: SOCIAL.facebook,  label: "Facebook"  },
  { Icon: Twitter,   href: SOCIAL.twitter,   label: "Twitter"   },
  { Icon: Linkedin,  href: SOCIAL.linkedin,  label: "LinkedIn"  },
  { Icon: Instagram, href: SOCIAL.instagram, label: "Instagram" },
].filter((s) => s.href);

/* ─── SOCIAL BUTTON ─────────────────────────────────────────────────────────── */
function SocialButton({ Icon, href, label }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="relative w-10 h-10 rounded-xl flex items-center justify-center"
      style={{
        background: hovered ? 'rgba(14,107,168,0.12)' : 'var(--am-card)',
        border: `1px solid ${hovered ? 'rgba(14,107,168,0.4)' : 'rgba(15,23,42,0.1)'}`,
        boxShadow: hovered ? '0 0 16px rgba(14,107,168,0.3)' : 'none',
        transition: 'all 0.2s ease',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.92 }}
    >
      <Icon size={15} style={{ color: hovered ? '#0E6BA8' : 'var(--am-ink-muted)', transition: 'color 0.2s' }} />
    </motion.a>
  );
}

/* ─── NAV LINK ──────────────────────────────────────────────────────────────── */
function NavLink({ label, to }) {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();
  return (
    <motion.a
      href={to}
      onClick={(e) => { e.preventDefault(); navigate(to); }}
      className="inline-flex w-fit items-center gap-2 rounded text-[15px] py-0.5"
      style={{ color: hovered ? 'var(--am-ink)' : 'var(--am-ink-muted)', transition: 'color 0.2s' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ x: 3 }}
      transition={{ duration: 0.15 }}
    >
      <motion.span
        className="w-1 h-1 rounded-full bg-[#0E6BA8] flex-shrink-0"
        animate={{ opacity: hovered ? 1 : 0.4, scale: hovered ? 1.4 : 1 }}
        transition={{ duration: 0.2 }}
      />
      {label}
    </motion.a>
  );
}

/* ─── CONTACT ROW ───────────────────────────────────────────────────────────── */
function ContactRow({ icon: Icon, href, children, color = '#0E6BA8' }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.a
      href={href}
      className="flex w-fit items-start gap-3 group rounded-lg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ x: 3 }}
      transition={{ duration: 0.15 }}
    >
      <span
        className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5"
        style={{
          background: hovered ? `${color}18` : 'var(--am-card)',
          border: `1px solid ${hovered ? color + '50' : 'rgba(15,23,42,0.1)'}`,
          transition: 'all 0.2s ease',
        }}
      >
        <Icon size={14} style={{ color: hovered ? color : 'var(--am-ink-muted)', transition: 'color 0.2s' }} />
      </span>
      <span
        className="text-sm leading-relaxed break-all sm:break-normal"
        style={{ color: hovered ? 'var(--am-ink)' : 'var(--am-ink-muted)', transition: 'color 0.2s' }}
      >
        {children}
      </span>
    </motion.a>
  );
}

/* ─── MAIN ──────────────────────────────────────────────────────────────────── */
export default function Footer() {
  const navigate = useNavigate();
  const tapCount  = useRef(0);
  const timer     = useRef(null);

  const handleLogoTap = () => {
    tapCount.current += 1;
    if (tapCount.current === 3) { navigate('/admin-login'); tapCount.current = 0; }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { tapCount.current = 0; }, 1000);
  };

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };
  const item = {
    hidden: { opacity: 0, y: 36 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-slate-200/70 text-slate-900">
      <div className="ft-bg" aria-hidden="true">
        <img src={`${process.env.PUBLIC_URL}/media/cinema-poster.jpg`} alt="" />
      </div>

      {/* Top separator */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg,transparent 0%,rgba(14,107,168,0.4) 30%,rgba(124,58,237,0.4) 70%,transparent 100%)' }}
      />

      {/* ── MAIN CONTENT ── */}
      <motion.div
        className="am-frame relative flex min-h-[620px] flex-col pt-24 pb-12 sm:min-h-[680px] sm:pt-28 sm:pb-14"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={container}
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr] gap-x-10 gap-y-14 lg:gap-x-12 lg:gap-y-16">

          {/* ── COL 1: Brand ── */}
          <motion.div variants={item} className="col-span-2 sm:col-span-3 lg:col-span-1 space-y-6 max-w-sm">
            <img
              src={typeof logo === "string" ? logo : logo.src}
              alt="AiMantra"
              onClick={handleLogoTap}
              className="h-12 w-auto cursor-pointer"
            />

            <p
              className="text-base leading-relaxed text-slate-600"
            >
              Building intelligent platforms and AI-powered products
              that help teams work smarter and scale faster.
            </p>

            {/* Social row */}
            <div className="flex gap-2 pt-1">
              {socialLinks.map(s => <SocialButton key={s.label} {...s} />)}
            </div>
          </motion.div>

          {/* ── COL 2–4: Nav Groups ── */}
          {navGroups.map((group) => (
            <motion.div key={group.label} variants={item}>
              <h2 className="text-[12px] font-semibold tracking-[0.2em] uppercase mb-6 text-slate-900">
                {group.label}
              </h2>
              <div className="flex flex-col gap-4">
                {group.links.map(link => <NavLink key={link.label} label={link.label} to={link.to} />)}
              </div>
            </motion.div>
          ))}

          {/* ── COL 5: Contact + Form ── */}
          <motion.div variants={item} className="col-span-2 sm:col-span-3 lg:col-span-1">
            <h2 className="text-[12px] font-semibold tracking-[0.2em] uppercase mb-6 text-slate-900">
              Get In Touch
            </h2>
            <div className="flex flex-col gap-5">
              <ContactRow icon={Mail} href={`mailto:${SITE.email}`} color="#0E6BA8">
                {SITE.email}
              </ContactRow>
              <ContactRow icon={Phone} href={`tel:${SITE.phoneHref}`} color="#EF202B">
                {SITE.phone}
              </ContactRow>
              <ContactRow icon={MapPin} href={SITE.mapsUrl} color="#0876BD">
                Gurugram, Haryana<br />India
              </ContactRow>
            </div>
          </motion.div>

        </div>

        {/* ── BOTTOM BAR ── */}
        <div
          className="mt-auto pt-12 flex flex-col md:flex-row items-center justify-between gap-5 border-t border-slate-200 text-center md:text-left"
        >
          <p
            className="text-xs text-slate-500"
          >
            © {new Date().getFullYear()} AiMantra. All rights reserved.
          </p>

          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {legalLinks.map(link => (
              <a
                key={link.label}
                href={link.to}
                onClick={(e) => { e.preventDefault(); navigate(link.to); }}
                className="text-xs text-slate-500 transition-colors duration-200 hover:text-brand rounded"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0E6BA8] inline-block" />
            <span
              className="text-xs text-slate-500"
            >
              Built with AI · Gurugram, India
            </span>
          </div>
        </div>

      </motion.div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.5; transform: scale(1.3); }
        }
      `}</style>
    </footer>
  );
}
