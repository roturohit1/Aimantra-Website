import { Link } from "../../../navigation";
import { ArrowRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { LineHeading, Reveal } from "../AboutMotion";
import { SITE } from "../../../config";

export default function AboutClosing() {
  return (
    <section className="ab-closing" aria-labelledby="ab-close-title">
      <div className="ab-closing-bg" aria-hidden="true">
        <span className="ab-orb ab-orb-blue" />
        <span className="ab-orb ab-orb-red" />
      </div>
      <div className="ab-wrap ab-closing-in">
        <p className="ab-kicker">
          <span>07</span> Let's talk
        </p>
        <LineHeading
          id="ab-close-title"
          className="ab-h-close"
          lines={["Bring us the problem.", <>We'll bring the <em className="ab-serif">software.</em></>]}
        />
        <Reveal as="p" className="ab-closing-lead" delay={0.15}>
          Tell us how your team works today and where it hurts. We'll come back with a clear plan: scope,
          timeline and a free proposal.
        </Reveal>
        <Reveal className="ab-closing-actions" delay={0.25}>
          <Link to="/contact" className="ab-btn ab-btn-primary ab-btn-lg">
            Get a free proposal
            <ArrowRight size={20} aria-hidden="true" />
          </Link>
          <Link to="/projects" className="ab-btn ab-btn-ghost ab-btn-lg">
            Explore our projects
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
        <Reveal className="ab-closing-meta" delay={0.35}>
          <a href={`mailto:${SITE.email}`}>
            <Mail size={16} aria-hidden="true" />
            {SITE.email}
          </a>
          <span>
            <MapPin size={16} aria-hidden="true" />
            {SITE.address}
          </span>
        </Reveal>
      </div>
    </section>
  );
}
