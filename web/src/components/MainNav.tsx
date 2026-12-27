"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function MainNav({ links }: { links: { label: string; id: string }[] }) {
  const pathname = usePathname();
  const [active, setActive] = useState<string | null>(null);
  const [atEnd, setAtEnd] = useState(false);

  // A section counts as "on screen" when it crosses a line a little above the middle.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          setActive((now) => (isIntersecting ? target.id : now === target.id ? null : now));
        }
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    for (const { id } of links) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => {
      observer.disconnect();
      setActive(null);
    };
  }, [links, pathname]);

  // The last section is short, so it can never reach that line. The end of the page counts instead.
  useEffect(() => {
    const check = () => {
      const page = document.documentElement.scrollHeight;
      setAtEnd(window.scrollY > 0 && window.scrollY + window.innerHeight >= page - 8);
    };
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  const last = links.at(-1)?.id;
  const current = atEnd && pathname === "/" ? last : active;

  return (
    <nav aria-label="Main" className="flex gap-4 sm:gap-8">
      {links.map(({ label, id }) => (
        <Link
          key={id}
          href={`/#${id}`}
          aria-current={current === id ? "location" : undefined}
          className="nav-link py-2.5"
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
