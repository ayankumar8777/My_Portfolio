"use client";

import { useEffect, useRef, useState } from "react";
import { navigation } from "@/content/portfolio";
import { cn } from "@/lib/utils";

const sectionIds = navigation.map((item) => item.href.slice(1));
const sectionOffset = 160;
const manualSelectionTimeoutMs = 2000;

export function ActiveNav() {
  const pendingSectionRef = useRef<string | null>(null);
  const pendingTimeoutRef = useRef<number | null>(null);
  const [activeSection, setActiveSection] = useState(() => {
    if (typeof window === "undefined") return sectionIds[0];
    const hashSection = window.location.hash.slice(1);
    return sectionIds.includes(hashSection) ? hashSection : sectionIds[0];
  });

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    if (!sections.length) return;
    const updateActiveSection = () => {
      const scrollPosition = window.scrollY + sectionOffset;
      const isNearPageBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      if (isNearPageBottom) { setActiveSection(sections[sections.length - 1].id); return; }
      let nextActiveSection = sections[0].id;
      for (const section of sections) {
        if (scrollPosition >= section.offsetTop) { nextActiveSection = section.id; continue; }
        break;
      }
      const pendingSection = pendingSectionRef.current;
      if (pendingSection && nextActiveSection !== pendingSection) return;
      if (pendingSection && nextActiveSection === pendingSection) {
        pendingSectionRef.current = null;
        if (pendingTimeoutRef.current !== null) { window.clearTimeout(pendingTimeoutRef.current); pendingTimeoutRef.current = null; }
      }
      setActiveSection(nextActiveSection);
    };
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    window.addEventListener("hashchange", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
      if (pendingTimeoutRef.current !== null) { window.clearTimeout(pendingTimeoutRef.current); pendingTimeoutRef.current = null; }
    };
  }, []);

  const queueManualSelection = (sectionId: string) => {
    pendingSectionRef.current = sectionId;
    setActiveSection(sectionId);
    if (pendingTimeoutRef.current !== null) window.clearTimeout(pendingTimeoutRef.current);
    pendingTimeoutRef.current = window.setTimeout(() => { pendingSectionRef.current = null; pendingTimeoutRef.current = null; }, manualSelectionTimeoutMs);
  };

  return (
    <nav aria-label="Section navigation" className="overflow-x-auto">
      <ul className="flex items-center gap-1 rounded-full border border-white/[0.08] bg-surface p-1 text-sm text-muted shadow-nav md:gap-2">
        {navigation.map((item) => {
          const isActive = activeSection === item.href.slice(1);
          const nextSection = item.href.slice(1);
          return (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onPointerDown={() => queueManualSelection(nextSection)}
                onClick={() => queueManualSelection(nextSection)}
                onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") queueManualSelection(nextSection); }}
                className={cn(
                  "block whitespace-nowrap rounded-full px-3.5 py-2 transition-all duration-700 ease-in-out [-webkit-tap-highlight-color:transparent]",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  "hover:bg-accent/[0.1] hover:text-accent",
                  isActive && "bg-accent text-black font-semibold shadow-[0_2px_8px_rgba(168,255,0,0.3)]"
                )}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
