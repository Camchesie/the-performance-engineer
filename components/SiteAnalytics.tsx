"use client";

import { Analytics } from "@vercel/analytics/next";

export default function SiteAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => {
        const url = new URL(event.url, window.location.origin);
        if (
          url.pathname === "/customer" ||
          url.pathname.startsWith("/customer/") ||
          url.pathname === "/engineering/success"
        ) {
          return null;
        }
        return { ...event, url: url.origin + url.pathname };
      }}
    />
  );
}
