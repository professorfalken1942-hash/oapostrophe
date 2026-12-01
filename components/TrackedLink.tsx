"use client";

import Link from "next/link";
import { track, type EventName } from "@/lib/analytics";

export default function TrackedLink({
  event,
  params,
  ...props
}: React.ComponentProps<typeof Link> & { event: EventName; params?: Record<string, string> }) {
  return <Link {...props} onClick={(e) => { track(event, params); props.onClick?.(e); }} />;
}
