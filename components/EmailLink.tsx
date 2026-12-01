"use client";

import { track } from "@/lib/analytics";
import { SITE } from "@/lib/site";

export default function EmailLink({ className }: { className?: string }) {
  return (
    <a className={className} href={`mailto:${SITE.email}`} onClick={() => track("email_clicked")}>
      {SITE.email}
    </a>
  );
}
