"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { headerNavLeft, headerNavRight } from "@/data/site";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { RollLink } from "@/components/ui/RollLink";
import { BrandLogo } from "./BrandLogo";
import { EnquiryPanel } from "./EnquiryPanel";

/** Routes that open on a full-bleed dark photograph; the header sits over it, transparent, in light type until the hero is passed. */
const OVERLAY_ROUTES = new Set(["/", "/contact"]);

type Panel = "menu" | "enquiry" | null;

export function SiteHeader() {
  const pathname = usePathname();
  const overlayRoute = OVERLAY_ROUTES.has(pathname);
  const [pastHero, setPastHero] = useState(false);
  const [openPath, setOpenPath] = useState<{ panel: Panel; path: string }>({ panel: null, path: pathname });
  const menuButton = useRef<HTMLButtonElement>(null);
  const enquiryButton = useRef<HTMLButtonElement>(null);
  // Panels close on navigation without an effect: a panel only counts as open on the route it was opened on.
  const panel = openPath.path === pathname ? openPath.panel : null;
  const setPanel = (next: Panel) => setOpenPath({ panel: next, path: pathname });

  useEffect(() => {
    if (!overlayRoute) return;
    const update = () => setPastHero(window.scrollY >= window.innerHeight - 30);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [overlayRoute]);

  useEffect(() => {
    if (!panel) return;
    const trigger = panel === "menu" ? menuButton.current : enquiryButton.current;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenPath((state) => ({ ...state, panel: null }));
      trigger?.focus();
    };
    // The phone panels do not exist from tablet width up, so a resize closes them.
    const wide = window.matchMedia("(min-width: 810px)");
    const onWide = () => wide.matches && setOpenPath((state) => ({ ...state, panel: null }));
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [panel]);

  const light = (overlayRoute && !pastHero) || panel !== null;
  const solid = !overlayRoute || pastHero;
  const close = () => setPanel(null);
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const linkRest = light ? "text-cream" : "text-muted";
  const linkHover = light ? "text-cream" : "text-foreground";
  const rule = light ? "border-cream-muted" : "border-border-strong";
  // 26 px glyph box as in the source; the invisible pseudo element lifts the tap target to 44 px.
  const iconButton = "relative grid size-[26px] place-items-center before:absolute before:-inset-2 before:content-['']";

  return (
    <header
      data-surface={light ? "dark" : undefined}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-(--motion-header-theme-duration) ease-inout ${
        panel ? "bg-footer-background text-cream" : solid ? "bg-background text-foreground" : "bg-transparent text-cream"
      }`}
    >
      <a
        href="#main"
        className="type-nav sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-10 focus:bg-lamplight focus:px-4 focus:py-3 focus:text-foreground"
      >
        Skip to content
      </a>

      {/* Tablet and desktop bar */}
      <div className="frame hidden px-5 pt-4 tablet:block">
        <nav aria-label="Primary" className={`grid grid-cols-[1fr_auto_1fr] items-center border-b pb-2 transition-colors duration-(--motion-header-theme-duration) ease-inout ${rule}`}>
          <ul className="flex items-center gap-[22px]">
            {headerNavLeft.map((link) => (
              <li key={link.href}>
                <RollLink href={link.href} current={isCurrent(link.href)} restClassName={linkRest} hoverClassName={linkHover}>
                  {link.label}
                </RollLink>
              </li>
            ))}
          </ul>
          <BrandLogo />
          <ul className="flex items-center justify-end gap-8">
            {headerNavRight.map((link) => (
              <li key={link.href}>
                <RollLink href={link.href} current={isCurrent(link.href)} restClassName={linkRest} hoverClassName={linkHover}>
                  {link.label}
                </RollLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Phone bar */}
      <div className={`px-2.5 tablet:hidden ${panel ? "pt-4" : "pt-2"}`}>
        <div
          className={`flex items-center justify-between pb-[7px] transition-colors duration-(--motion-header-theme-duration) ease-inout ${
            panel ? "" : `border-b ${rule}`
          }`}
        >
          <BrandLogo onClick={close} />
          <div className="flex items-center gap-4">
            <button
              ref={enquiryButton}
              type="button"
              className="type-nav relative p-0.5 before:absolute before:-inset-3 before:content-['']"
              aria-expanded={panel === "enquiry"}
              aria-controls="enquiry-panel"
              onClick={() => setPanel(panel === "enquiry" ? null : "enquiry")}
            >
              Enquire
            </button>
            <button
              ref={menuButton}
              type="button"
              className={iconButton}
              aria-label={panel === "menu" ? "Close menu" : "Open menu"}
              aria-expanded={panel === "menu"}
              aria-controls="mobile-menu"
              onClick={() => setPanel(panel === "menu" ? null : "menu")}
            >
              {panel === "menu" ? <CloseIcon size={18} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </div>

        {panel === "menu" && (
          <nav id="mobile-menu" aria-label="Mobile" className="anim-panel pb-10 pt-1">
            <ul className="flex flex-col items-center gap-[22px]">
              {[...headerNavLeft, ...headerNavRight].map((link) => (
                <li key={link.href}>
                  <RollLink
                    href={link.href}
                    onClick={close}
                    current={isCurrent(link.href)}
                    restClassName="text-cream"
                    hoverClassName="text-cream"
                  >
                    {link.label}
                  </RollLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {panel === "enquiry" && <EnquiryPanel onClose={close} />}
      </div>
    </header>
  );
}
