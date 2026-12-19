"use client";

import { usePathname, useRouter } from "next/navigation";
import { scrollToSection } from "@/utils/scroll-to-section";

/**
 * Returns a handler that navigates home if needed and smoothly scrolls
 * to the target section id (or the top of the page when omitted).
 */
export function useScrollToSection() {
  const router = useRouter();
  const pathname = usePathname();

  return (id?: string) => {
    if (pathname !== "/") {
      router.push("/");
      setTimeout(() => scrollToSection(id), 150);
    } else {
      scrollToSection(id);
    }
  };
}
