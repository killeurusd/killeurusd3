"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export default function HomeOnlyCopy({ home, children }: { home: ReactNode; children: ReactNode }) {
  return usePathname() === "/" ? home : children;
}
