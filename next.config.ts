import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Save the resume under the same name wherever it is downloaded from.
  async headers() {
    return ["Abin_Varghese_Resume", "Abin-Varghese"].map((file) => ({
      source: `/resume/${file}.pdf`,
      headers: [{ key: "Content-Disposition", value: 'inline; filename="Abin Varghese_resume.pdf"' }],
    }));
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
