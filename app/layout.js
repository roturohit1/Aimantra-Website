import "../src/index.css";
import "../src/styles/animation.css";
import "../src/styles/dark.css";
import { Providers } from "../src/SiteShell";

const DESCRIPTION =
  "AI Mantra builds AI-powered software, HRMS platforms and custom digital products. Talk to us for a free proposal.";

export const viewport = {
  themeColor: "#F7F8FB",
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

const themeBoot = `(function(){try{var saved=localStorage.getItem("am-theme");var theme=saved==="dark"||saved==="light"?saved:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.setAttribute("data-theme",theme);document.documentElement.style.colorScheme=theme;}catch(e){document.documentElement.setAttribute("data-theme","light");}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
