"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const NAV = [
  { href: "/search", label: "Search" },
  { href: "/list", label: "My list" },
  { href: "/recommendations", label: "Recommendations" },
  { href: "/contacts", label: "Contacts" },
];

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const asideRef = useRef<HTMLElement>(null);

  
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (asideRef.current && !asideRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }; 
    document.addEventListener("pointerdown", onPointerDown);
   
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
     
    };
  }, [open]);

  return (
    <>
  
      <div className="w-16 shrink-0 sm:w-24" aria-hidden />

      <aside
        ref={asideRef}
        className={`fixed inset-y-0 left-0 z-40 flex flex-col bg-crimson shadow-[4px_0_24px_rgba(0,0,0,0.5)] transition-[width] duration-300 ease-out ${
          open ? "w-72 sm:w-[22rem]" : "w-16 sm:w-24"
        }`}
      >
        <div className={`flex p-3 sm:p-4 ${open ? "justify-end" : "justify-center"}`}>
          
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="main-nav"
            className="group flex h-10 w-10 cursor-pointer flex-col justify-center rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span className="flex w-full flex-col gap-[5px] transition-transform duration-200 group-hover:scale-105">
              <span className="block h-[5px] w-full rounded-full bg-black" />
              <span className="block h-[5px] w-full rounded-full bg-black" />
              <span className="block h-[5px] w-full rounded-full bg-black" />
            </span>
          </button>
        </div>

        <nav
          id="main-nav"
          className={`mt-4 flex flex-col gap-3 transition-opacity duration-200 ${
            open ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`relative block py-2 pr-6 text-right text-lg tracking-wide text-black transition-colors hover:text-white focus-visible:text-white focus-visible:outline-none ${
                  active ? "bg-gradient-to-r from-white/40 via-white/10 to-transparent" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}