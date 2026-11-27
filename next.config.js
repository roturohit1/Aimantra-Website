const path = require("path");

const reactAppEnv = { PUBLIC_URL: "" };
for (const key of Object.keys(process.env)) {
  if (key.startsWith("REACT_APP_")) reactAppEnv[key] = process.env[key];
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  devIndicators: false,
  reactStrictMode: true,
  poweredByHeader: false,
  env: reactAppEnv,
  images: { unoptimized: true },
  onDemandEntries: {
    maxInactiveAge: 60 * 60 * 1000,
    pagesBufferLength: 8,
  },
  transpilePackages: [
    "three",
    "@react-three/fiber",
    "@react-three/drei",
    "@splinetool/react-spline",
  ],
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/ayurmuni-preview",
          destination: "/ayurmuni-preview/index.html",
        },
        {
          source: "/ayurmuni-preview/",
          destination: "/ayurmuni-preview/index.html",
        },
      ],
    };
  },
};

module.exports = nextConfig;
