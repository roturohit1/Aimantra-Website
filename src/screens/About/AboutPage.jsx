"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import AboutHero from "./sections/AboutHero";
import AboutStory from "./sections/AboutStory";
import AboutPhilosophy from "./sections/AboutPhilosophy";
import AboutServices from "./sections/AboutServices";
import AboutWork from "./sections/AboutWork";
import AboutProcess from "./sections/AboutProcess";
import AboutWhy from "./sections/AboutWhy";
import AboutClosing from "./sections/AboutClosing";
import "./about.css";

const TITLE = "About AiMantra | Website, App & Custom Software Development, Gurugram";
const DESCRIPTION =
  "AiMantra is a software development company in Gurugram building websites, web applications, mobile apps and custom software, including AyurMuni, Consult AI and enterprise HRMS portals.";

function setMeta(selector, attr, key, value) {
  let el = document.head.querySelector(selector);
  const created = !el;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  const previous = el.getAttribute("content");
  el.setAttribute("content", value);
  return () => (created ? el.remove() : el.setAttribute("content", previous || ""));
}

function useDocumentMeta() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = TITLE;
    const restore = [
      setMeta('meta[name="description"]', "name", "description", DESCRIPTION),
      setMeta('meta[property="og:title"]', "property", "og:title", TITLE),
      setMeta('meta[property="og:description"]', "property", "og:description", DESCRIPTION),
    ];
    return () => {
      document.title = prevTitle;
      restore.forEach((fn) => fn());
    };
  }, []);
}

export default function AboutPage() {
  useDocumentMeta();
  return (
    <MotionConfig reducedMotion="user">
      <main className="ab" id="main">
        <AboutHero />
        <AboutStory />
        <AboutPhilosophy />
        <AboutServices />
        <AboutWork />
        <AboutProcess />
        <AboutWhy />
        <AboutClosing />
      </main>
    </MotionConfig>
  );
}
