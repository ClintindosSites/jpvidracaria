import type { MetadataRoute } from "next";

import { company } from "@/data/company";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = (company.website || "https://jpvidros.com.br").replace(
    /\/+$/,
    ""
  );

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },

    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
