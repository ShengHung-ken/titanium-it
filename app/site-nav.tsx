"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { parseNavGameItems, type SiteSettings } from "@/lib/site-content";

export interface SiteNavItem {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
}

/** 全站共用導覽：遊戲三項收進「遊戲專區」下拉選單。 */
export function buildSiteNavItems(
  settings: SiteSettings,
  options: { homePrefix?: boolean; includeAbout?: boolean } = {},
): SiteNavItem[] {
  const home = (url: string) =>
    options.homePrefix && url.startsWith("#") ? `/${url}` : url;
  const items: SiteNavItem[] = [
    { label: settings.nav_home, href: home(settings.nav_home_url) },
    { label: settings.nav_products, href: home(settings.nav_products_url) },
    { label: settings.nav_services, href: home(settings.nav_services_url) },
    {
      label: settings.nav_games,
      children: parseNavGameItems(settings),
    },
    { label: settings.nav_articles, href: settings.nav_articles_url },
  ];
  if (options.includeAbout) {
    items.push({ label: settings.nav_about, href: home(settings.nav_about_url) });
  }
  items.push({ label: settings.nav_contact, href: home(settings.nav_contact_url) });
  return items;
}

function isActive(item: SiteNavItem, activeHref?: string): boolean {
  if (!activeHref) return false;
  if (item.href === activeHref) return true;
  return !!item.children?.some((child) => child.href === activeHref);
}

/**
 * 頁首導覽：桌面下拉（hover／點擊展開）、手機漢堡選單（遊戲專區可展開收合）。
 * 手機面板以 absolute 貼齊頁首下方，頁首需為 sticky／relative 定位。
 */
export function SiteHeaderNav({
  settings,
  activeHref,
  homePrefix,
  includeAbout,
  mobileExtra,
}: {
  settings: SiteSettings;
  activeHref?: string;
  homePrefix?: boolean;
  includeAbout?: boolean;
  mobileExtra?: (closeMobile: () => void) => React.ReactNode;
}) {
  const items = buildSiteNavItems(settings, { homePrefix, includeAbout });
  const [desktopOpen, setDesktopOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileExpanded(null);
  };

  return (
    <>
      <nav className="hidden items-center gap-7 text-sm text-slate-300 lg:flex" aria-label="主選單">
        {items.map((item) =>
          item.children ? (
            <div key={item.label} className="group relative">
              <button
                type="button"
                aria-haspopup="true"
                aria-expanded={desktopOpen === item.label}
                onClick={() =>
                  setDesktopOpen((current) => (current === item.label ? null : item.label))
                }
                className={`inline-flex items-center gap-1 py-2 transition hover:text-white ${
                  isActive(item, activeHref) ? "font-bold text-white" : ""
                }`}
              >
                {item.label}
                <ChevronDown
                  className={`h-4 w-4 transition-transform group-hover:rotate-180 ${
                    desktopOpen === item.label ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`absolute left-1/2 top-full z-50 w-48 -translate-x-1/2 pt-2 transition ${
                  desktopOpen === item.label
                    ? "visible opacity-100"
                    : "invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
                }`}
              >
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0a1220] py-2 shadow-2xl shadow-black/60">
                  {item.children.map((child) => (
                    <Link
                      key={child.label + child.href}
                      href={child.href}
                      {...(/^https?:\/\//i.test(child.href)
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      onClick={() => setDesktopOpen(null)}
                      className={`block px-4 py-2.5 transition hover:bg-blue-500/10 hover:text-white ${
                        child.href === activeHref ? "font-bold text-white" : ""
                      }`}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <Link
              key={item.label + item.href}
              href={item.href!}
              className={`py-2 transition hover:text-white ${
                isActive(item, activeHref) ? "font-bold text-white" : ""
              }`}
            >
              {item.label}
            </Link>
          ),
        )}
      </nav>

      <button
        type="button"
        onClick={() => setMobileOpen((current) => !current)}
        aria-label={
          mobileOpen ? settings.mobile_menu_close_label : settings.mobile_menu_open_label
        }
        aria-expanded={mobileOpen}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition hover:border-blue-400/40 hover:bg-blue-500/10 lg:hidden"
      >
        {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {mobileOpen && (
        <div className="absolute inset-x-0 top-full z-50 border-t border-white/10 bg-[#050910] shadow-2xl shadow-black/60 px-5 pb-5 pt-3 backdrop-blur-xl lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-2" aria-label="手機選單">
            {items.map((item) =>
              item.children ? (
                <div key={item.label}>
                  <button
                    type="button"
                    aria-expanded={mobileExpanded === item.label}
                    onClick={() =>
                      setMobileExpanded((current) =>
                        current === item.label ? null : item.label,
                      )
                    }
                    className={`flex w-full items-center justify-between rounded-xl border border-transparent px-4 py-3 text-left text-sm font-semibold transition hover:border-blue-500/20 hover:bg-blue-500/10 hover:text-white ${
                      isActive(item, activeHref) ? "text-white" : "text-slate-300"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileExpanded === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileExpanded === item.label && (
                    <div className="ml-4 flex flex-col gap-1 border-l border-white/10 pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.label + child.href}
                          href={child.href}
                          {...(/^https?:\/\//i.test(child.href)
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                          onClick={closeMobile}
                          className={`rounded-lg px-3 py-2.5 text-sm font-semibold transition hover:bg-blue-500/10 hover:text-white ${
                            child.href === activeHref ? "text-white" : "text-slate-300"
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label + item.href}
                  href={item.href!}
                  onClick={closeMobile}
                  className={`rounded-xl border border-transparent px-4 py-3 text-sm font-semibold transition hover:border-blue-500/20 hover:bg-blue-500/10 hover:text-white ${
                    isActive(item, activeHref) ? "text-white" : "text-slate-300"
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}
            {mobileExtra?.(closeMobile)}
          </nav>
        </div>
      )}
    </>
  );
}
