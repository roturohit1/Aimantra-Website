import { useState } from "react";
import { Eyebrow, TextLink } from "../../ui/kit";
import Reveal from "../../ui/Reveal";
import { pub } from "../../ui/Media";
import { CEO } from "../../data/company";

export default function Leadership({ index = "06", link = true }) {
  const [failed, setFailed] = useState(false);
  return (
    <section id="leadership" className="section lead" aria-labelledby="lead-title">
      <div className="wrap lead__grid">
        <Reveal mask className="lead__photo">
          {failed ? (
            <div className="lead__fallback" aria-hidden="true">
              SB
            </div>
          ) : (
            <img
              src={pub(CEO.image)}
              alt={`${CEO.name}, ${CEO.role} of AiMantra`}
              width="954"
              height="960"
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
            />
          )}
        </Reveal>
        <div className="lead__copy">
          <Reveal>
            <Eyebrow index={index}>Leadership</Eyebrow>
          </Reveal>
          <Reveal delay={1}>
            <blockquote className="lead__quote">
              <p>“{CEO.quote}”</p>
            </blockquote>
          </Reveal>
          <Reveal delay={2}>
            <p className="lead__body">{CEO.body}</p>
          </Reveal>
          <Reveal delay={3} className="lead__sign">
            <div>
              <h2 id="lead-title" className="lead__name">
                {CEO.name}
              </h2>
              <p className="lead__role">{CEO.role}, AiMantra</p>
            </div>
            {link && <TextLink to="/about">About AiMantra</TextLink>}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
