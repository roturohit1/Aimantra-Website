/**
 * Live CMS loaders with static fallbacks from work.js / company.js / config.js.
 */
import { useEffect, useState } from "react";
import {
  fetchCareers,
  fetchContentBlock,
  fetchProjects,
  fetchServices,
  fetchSiteSettings,
} from "../axios";
import { SITE as STATIC_SITE, SOCIAL as STATIC_SOCIAL } from "../config";
import { OPENINGS as STATIC_OPENINGS, mapCareerFromApi } from "./careers";
import {
  CEO as STATIC_CEO,
  DIFFERENCE as STATIC_DIFFERENCE,
  INDUSTRIES as STATIC_INDUSTRIES,
  PRINCIPLES as STATIC_PRINCIPLES,
  PROCESS as STATIC_PROCESS,
  SERVICES as STATIC_SERVICES,
  STRENGTHS as STATIC_STRENGTHS,
  TAGLINE as STATIC_TAGLINE,
} from "./company";
import { PROJECTS as STATIC_PROJECTS, byId as STATIC_BY_ID } from "./work";

export function useCmsProjects() {
  const [data, setData] = useState(STATIC_PROJECTS);
  const [fromApi, setFromApi] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchProjects()
      .then((rows) => {
        if (cancelled || !rows?.length) return;
        setData(rows);
        setFromApi(true);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return { data, fromApi };
}

export function useCmsProjectMap() {
  const { data: projects, fromApi } = useCmsProjects();
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
  return { projects, byId: fromApi ? byId : { ...STATIC_BY_ID, ...byId }, fromApi };
}

export function useCmsServices() {
  const [data, setData] = useState(STATIC_SERVICES);
  const [fromApi, setFromApi] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchServices()
      .then((rows) => {
        if (cancelled || !rows?.length) return;
        setData(rows);
        setFromApi(true);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return { data, fromApi };
}

/** Active careers for the public /career page (Admin → Careers). */
export function useCmsCareers() {
  const [data, setData] = useState(STATIC_OPENINGS);
  const [fromApi, setFromApi] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchCareers()
      .then((rows) => {
        if (cancelled) return;
        if (Array.isArray(rows)) {
          setData(rows.map(mapCareerFromApi).filter(Boolean));
          setFromApi(true);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { data, fromApi, loading };
}

export function useCmsSite() {
  const [site, setSite] = useState({
    ...STATIC_SITE,
    tagline: STATIC_TAGLINE,
    social: STATIC_SOCIAL,
    ceo: STATIC_CEO,
  });

  useEffect(() => {
    let cancelled = false;
    fetchSiteSettings()
      .then((s) => {
        if (cancelled || !s) return;
        setSite({
          name: STATIC_SITE.name,
          email: s.email || STATIC_SITE.email,
          phone: s.phone || STATIC_SITE.phone,
          phoneHref: (s.phone || STATIC_SITE.phoneHref || "").replace(/[^+\d]/g, ""),
          address: s.address || STATIC_SITE.address,
          mapsUrl: s.maps_url || STATIC_SITE.mapsUrl,
          tagline: s.tagline || STATIC_TAGLINE,
          social: {
            facebook: s.facebook_url || STATIC_SOCIAL.facebook,
            twitter: s.twitter_url || STATIC_SOCIAL.twitter,
            linkedin: s.linkedin_url || STATIC_SOCIAL.linkedin,
            instagram: s.instagram_url || STATIC_SOCIAL.instagram,
          },
          ceo: {
            name: s.ceo_name || STATIC_CEO.name,
            role: s.ceo_role || STATIC_CEO.role,
            image: s.ceo_image || STATIC_CEO.image,
            quote: s.ceo_quote || STATIC_CEO.quote,
            body: s.ceo_body || STATIC_CEO.body,
          },
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return site;
}

const BLOCK_FALLBACKS = {
  industries: STATIC_INDUSTRIES,
  process: STATIC_PROCESS,
  principles: STATIC_PRINCIPLES,
  strengths: STATIC_STRENGTHS,
  difference: STATIC_DIFFERENCE,
};

export function useCmsBlock(key) {
  const fallback = BLOCK_FALLBACKS[key] || [];
  const [data, setData] = useState(fallback);
  const [fromApi, setFromApi] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchContentBlock(key)
      .then((block) => {
        if (cancelled) return;
        if (Array.isArray(block?.payload) && block.payload.length) {
          setData(block.payload);
          setFromApi(true);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [key]);

  return { data, fromApi };
}
