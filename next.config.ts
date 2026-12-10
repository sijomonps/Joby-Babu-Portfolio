import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export",
  devIndicators: false,
  experimental: {
    // Use the compiler API to avoid a CLI output capture issue on Node.js 26.
    useTypeScriptCli: false,
  },
};

export default config;
