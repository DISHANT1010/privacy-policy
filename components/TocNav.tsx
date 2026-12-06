"use client";

import { useEffect, useState } from "react";

type Item = { id: string; num: string; label: string };

/** Distance from the top of the viewport (below the sticky header) at which a section counts as "current". */
const OFFSET = 140;

/**
 * Desktop table of contents. The links are rendered on the server (plain anchors);
 * JavaScript only adds the "current section" highlight while scrolling.
 */
export function TocNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current: string | null = null;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= OFFSET) current = item.id;
      }
      // At the very bottom of the page, highlight the last section.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = items[items.length - 1]?.id ?? current;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <ol className="toc-list">
      {items.map((t) => (
        <li key={t.id}>
          <a href={`#${t.id}`} className={active === t.id ? "is-active" : undefined} aria-current={active === t.id ? "location" : undefined}>
            <span className="toc-num">{t.num}</span>
            <span>{t.label}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}
