import "../src/index.css";
import "../src/styles/tokens.css";
import "../src/styles/system.css";
import "../src/styles/motion.css";
import { Providers } from "../src/SiteShell";

const DESCRIPTION =
  "AI Mantra builds AI-powered software, HRMS platforms and custom digital products. Talk to us for a free proposal.";

export const viewport = {
  themeColor: "#F6F7F9",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: {
    default: "AI Mantra",
    template: "%s",
  },
  description: DESCRIPTION,
  applicationName: "AI Mantra",
  icons: { icon: "/favicon.png" },
  manifest: "/manifest.json",
  openGraph: {
    title: "AI Mantra",
    description: "AI-powered software, HRMS and custom digital products.",
    type: "website",
  },
};

const themeBoot = `(function(){try{var saved=localStorage.getItem("am-theme");var theme=saved==="dark"||saved==="light"?saved:"light";document.documentElement.setAttribute("data-theme",theme);document.documentElement.style.colorScheme=theme;document.documentElement.classList.add("js");}catch(e){document.documentElement.setAttribute("data-theme","light");}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        {/* Poppins is self-hosted from /public/fonts (public/fonts/poppins.css). */}
        <link rel="preload" href="/fonts/poppins-400-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/poppins-600-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="stylesheet" href="/fonts/poppins.css" />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
