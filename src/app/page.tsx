import type { Metadata } from "next";
import PortfolioClient from "@/app/_components/portfolio-client";
import { siteConfig } from "@/lib/seo";

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function Home() {
  return <PortfolioClient />;
}
