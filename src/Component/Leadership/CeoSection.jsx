import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "../../navigation";
import "./CeoSection.css";

const CEO = {
  name: "Susheel Bhardwaj",
  role: "Founder & CMD",
  image: `${process.env.PUBLIC_URL}/leadership/ceo.jpg`,
  quote:
    "Intelligent platforms, automation systems, and scalable SaaS products — designed with care and built to scale.",
  body:
    "From Gurugram, AiMantra helps startups and enterprises turn ambitious ideas into products that ship — HRMS, analytics platforms, and AI-powered enterprise tools built for real use, not demos.",
};

const ease = [0.22, 1, 0.36, 1];

export default function CeoSection() {
  const reduce = useReducedMotion();
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="leadership" className="ceo" aria-labelledby="ceo-heading">
      <div className="ceo-field" aria-hidden="true">
        <span className="ceo-field-glow" />
        <span className="ceo-field-glow ceo-field-glow--warm" />
        <span className="ceo-field-edge" />
      </div>

      <div className="am-frame ceo-inner">
        <div className="ceo-layout">
          <motion.figure
            className="ceo-media"
            initial={reduce ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease }}
          >
            <div className="ceo-frame" aria-hidden="true" />
            <div className={`ceo-shot${photoFailed ? " is-failed" : ""}`}>
              {photoFailed && (
                <div className="ceo-fallback" aria-hidden="true">
                  <span>SB</span>
                </div>
              )}
              {!photoFailed && (
                <img
                  src={CEO.image}
                  alt={`${CEO.name}, ${CEO.role} of AiMantra`}
                  width={900}
                  height={1120}
                  loading="lazy"
                  decoding="async"
                  onError={() => setPhotoFailed(true)}
                />
              )}
              <span className="ceo-shot-veil" aria-hidden="true" />
            </div>
            <figcaption className="ceo-caption">
              <span>Gurugram</span>
              <i />
              <span>AiMantra</span>
            </figcaption>
          </motion.figure>

          <motion.div
            className="ceo-copy"
            initial={reduce ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, delay: reduce ? 0 : 0.12, ease }}
          >
            <p className="ceo-kicker">
              <i aria-hidden="true" />
              {CEO.role}
            </p>

            <h2 id="ceo-heading" className="ceo-name">
              Susheel{" "}
              <span className="ceo-name-break">Bhardwaj</span>
            </h2>

            <blockquote className="ceo-lead">{CEO.quote}</blockquote>
            <p className="ceo-body">{CEO.body}</p>

            <div className="ceo-foot">
              <div className="ceo-meta">
                <strong>{CEO.name}</strong>
                <span>Gurugram · AiMantra</span>
              </div>
              <Link className="ceo-cta" to="/about">
                About AiMantra
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
