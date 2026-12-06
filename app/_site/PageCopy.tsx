"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { PRICE_ACTION_PATH } from "./nav";

export default function PageCopy({
  updated,
  children,
  paths = ["/", "/vision", "/blog", "/contact", PRICE_ACTION_PATH],
}: {
  updated: ReactNode;
  children: ReactNode;
  paths?: readonly string[];
}) {
  return paths.includes(usePathname()) ? updated : children;
}
