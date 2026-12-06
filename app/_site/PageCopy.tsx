"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { refreshedContentPaths } from "./nav";

export default function PageCopy({
  updated,
  children,
  paths = ["/", ...refreshedContentPaths],
}: {
  updated: ReactNode;
  children: ReactNode;
  paths?: readonly string[];
}) {
  return paths.includes(usePathname()) ? updated : children;
}
