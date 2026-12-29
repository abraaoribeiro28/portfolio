"use client";

import { useRef } from "react";
import { MenuIcon } from "@/components/ui/icons";
import { navItems } from "@/config/site";

const MENU_ID = "menu-principal";

/**
 * Uses the native Popover API, which already handles Escape, outside clicks
 * and focus return. Script is only needed to close it after choosing a link.
 */
export function MobileMenu() {
  const menuRef = useRef<HTMLElement>(null);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        popoverTarget={MENU_ID}
        aria-label="Menu"
        className="grid size-11 place-items-center rounded-full border border-white/60 text-white"
      >
        <MenuIcon className="size-5" />
      </button>

      <nav
        ref={menuRef}
        id={MENU_ID}
        popover="auto"
        aria-label="Principal"
        className="fixed inset-auto top-20 right-5 m-0 w-56 rounded-3xl bg-surface p-3 text-ink shadow-card sm:right-8"
      >
        <ul>
          {navItems.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => menuRef.current?.hidePopover()}
                className="block rounded-2xl px-4 py-3 text-lg font-medium hover:bg-surface-muted"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
