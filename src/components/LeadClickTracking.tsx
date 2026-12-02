"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

export default function LeadClickTracking() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) {
        return;
      }

      const href = event.target.closest("a[href]")?.getAttribute("href") ?? "";
      if (href.startsWith("https://wa.me")) {
        track("whatsapp");
      } else if (href.startsWith("tel:")) {
        track("telefone");
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
