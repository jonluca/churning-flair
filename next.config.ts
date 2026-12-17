/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./src/env.js";
import { type NextConfig } from "next";

// Omit engines.node so Vercel honors Node 24 until its Node 26 runtime includes the fix for CVE-2026-143945.
const [major, minor = 0, patch = 0] = process.versions.node.split(".").map(Number);
if (major === 26 && (minor < 15 || (minor === 15 && patch < 1))) {
  throw new Error("Node.js 26 requires 26.15.1 or later.");
}

const config = {
  reactStrictMode: true,
  poweredByHeader: false,
  reactCompiler: true,
  experimental: {
    scrollRestoration: true,
    largePageDataBytes: 512 * 100000,
    serverSourceMaps: true,
    optimizeServerReact: true,
  },
} satisfies NextConfig;

export default config;
