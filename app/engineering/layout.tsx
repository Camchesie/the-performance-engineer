import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Hub | Guides, Templates & Toolkit",
  description:
    "Find practical engineering guides, free Excel and Word templates, and the PETE toolkit for downtime, fault finding, reliability and maintenance.",
  alternates: {
    canonical: "/engineering",
  },
  openGraph: {
    type: "website",
    url: "/engineering",
    title: "PETE Engineering Hub",
    description:
      "Engineering guides, free templates and the PETE Engineering Toolkit.",
    images: ["/pte-logo.png"],
  },
};

export default function EngineeringLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
