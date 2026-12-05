"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export default function PageCopy({
  updated,
  children,
  paths = ["/", "/vision", "/blog", "/contact"],
}: {
  updated: ReactNode;
  children: ReactNode;
  paths?: readonly string[];
}) {
  return paths.includes(usePathname()) ? updated : children;
}
