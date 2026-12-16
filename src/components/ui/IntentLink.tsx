"use client";

import Link from "next/link";
import { useState, type ComponentProps } from "react";

type Props = Omit<ComponentProps<typeof Link>, "prefetch" | "onMouseEnter" | "onFocus" | "onPointerDown">;

/** Fetch the full route on intent, without downloading every destination in a menu. */
export default function IntentLink(props: Props) {
  const [intent, setIntent] = useState(false);
  function prepare() {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!connection?.saveData) setIntent(true);
  }
  return <Link {...props} prefetch={intent} onMouseEnter={prepare} onFocus={prepare} onPointerDown={prepare} />;
}
