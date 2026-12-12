"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NavigationMenu } from "radix-ui";
import { ArrowRight, ChevronDown, Heart, Mail, Menu, Phone } from "lucide-react";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { YouTubeIcon } from "@/components/ui/icons";
import { DonateDialogButton } from "@/components/sections/donate-dialog";
import { mainNav, site, type NavItem } from "@/content/site";
import { cn } from "@/lib/utils";

function matches(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** A menu is active on its own page and on any page its dropdown links to (About stays lit on /team). */
function isActive(pathname: string, item: NavItem) {
  return [item.href, ...(item.children ?? []).map((c) => c.href.split("#")[0])].some((href) => matches(pathname, href));
}

/** Thin contact strip above the main navigation (scrolls away; the header below stays). */
export function TopBar() {
  return (
    <div className="hidden bg-ink text-ink-foreground md:block">
      <div className="container-page flex h-10 items-center justify-between gap-6 text-xs">
        <div className="flex items-center gap-6 text-white/75">
          <a href={`mailto:${site.email}`} className="flex items-center gap-2 py-1.5 transition hover:text-white">
            <Mail className="size-3.5 text-leaf" aria-hidden="true" />
            {site.email}
          </a>
          <a href={site.phones[0].href} className="flex items-center gap-2 py-1.5 transition hover:text-white">
            <Phone className="size-3.5 text-leaf" aria-hidden="true" />
            {site.phones[0].display}
          </a>
        </div>
        <div className="flex items-center gap-5 text-white/75">
          <span className="font-display italic text-white/85">{site.motto}</span>
          <a
            href={site.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="-m-1.5 grid size-7 place-items-center transition hover:text-white"
            aria-label="Lenity Hearts on YouTube"
          >
            <YouTubeIcon className="size-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

const linkBase = "inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-sm font-medium transition-colors xl:px-3.5";
const linkIdle = "text-foreground/75 hover:bg-muted hover:text-foreground";
const linkActive = "bg-primary-soft text-primary";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300",
        scrolled
          ? "border-border bg-background/90 shadow-[0_6px_24px_-12px_hsl(214_60%_20%/0.18)] backdrop-blur-lg"
          : "border-border/60 bg-background",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <div className="container-page flex h-18 items-center justify-between gap-4 xl:gap-6">
        <Logo />

        <NavigationMenu.Root aria-label="Main" className="relative hidden lg:block">
          <NavigationMenu.List className="flex items-center gap-0.5">
            {mainNav.map((item) => {
              const active = isActive(pathname, item);
              if (item.children) {
                return (
                  <NavigationMenu.Item key={item.href} className="relative">
                    <NavigationMenu.Trigger className={cn(linkBase, "group", active ? linkActive : linkIdle)}>
                      {item.label}
                      <ChevronDown
                        className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
                        aria-hidden="true"
                      />
                    </NavigationMenu.Trigger>
                    <NavigationMenu.Content className="absolute left-1/2 top-full w-[26rem] -translate-x-1/2 pt-3 data-[state=open]:animate-[fade-up_0.2s_ease-out]">
                      <div className="rounded-2xl border bg-card p-2 shadow-[0_24px_60px_-20px_hsl(214_60%_20%/0.35)]">
                        <ul>
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <NavigationMenu.Link asChild>
                                <Link href={child.href} className="block rounded-xl px-4 py-3 transition hover:bg-muted">
                                  <span className="block text-sm font-semibold text-foreground">{child.label}</span>
                                  <span className="mt-0.5 block text-xs text-muted-foreground">{child.description}</span>
                                </Link>
                              </NavigationMenu.Link>
                            </li>
                          ))}
                        </ul>
                        <NavigationMenu.Link asChild>
                          <Link
                            href={item.href}
                            className="mt-1 flex items-center justify-between rounded-xl bg-primary-soft px-4 py-3 text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
                          >
                            {item.overviewLabel ?? `All ${item.label.toLowerCase()}`} <ArrowRight className="size-4" aria-hidden="true" />
                          </Link>
                        </NavigationMenu.Link>
                      </div>
                    </NavigationMenu.Content>
                  </NavigationMenu.Item>
                );
              }
              return (
                <NavigationMenu.Item key={item.href}>
                  <NavigationMenu.Link asChild active={active}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(linkBase, active ? linkActive : linkIdle)}
                    >
                      {item.label}
                    </Link>
                  </NavigationMenu.Link>
                </NavigationMenu.Item>
              );
            })}
          </NavigationMenu.List>
        </NavigationMenu.Root>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <DonateDialogButton className="hidden sm:inline-flex" />

          <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
            <DialogTrigger asChild>
              <button
                type="button"
                className="grid size-10 place-items-center rounded-full hover:bg-muted lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </button>
            </DialogTrigger>
            <DialogContent side="right" className="flex flex-col overflow-y-auto p-6" aria-describedby={undefined}>
              <DialogTitle className="sr-only">Site menu</DialogTitle>
              <div onClick={() => setMenuOpen(false)}>
                <Logo />
              </div>
              <nav aria-label="Mobile" className="mt-8 flex-1">
                <ul className="space-y-1">
                  {mainNav.map((item) => {
                    const active = isActive(pathname, item);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "block rounded-lg px-4 py-2.5 font-display text-xl transition-colors",
                            active ? "bg-primary-soft text-primary" : "text-foreground hover:bg-muted",
                          )}
                        >
                          {item.label}
                        </Link>
                        {item.children && (
                          <ul className="mb-2 ml-4 border-l pl-3">
                            {item.children.map((child) => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={() => setMenuOpen(false)}
                                  className="block rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <Button asChild variant="accent" size="lg" className="mt-6 w-full">
                <Link href="/donate" onClick={() => setMenuOpen(false)}>
                  <Heart className="fill-current" /> Donate
                </Link>
              </Button>
              <div className="mt-6 space-y-1 text-center text-sm text-muted-foreground">
                <a href={`mailto:${site.email}`} className="block break-all hover:text-foreground">
                  {site.email}
                </a>
                <a href={site.phones[0].href} className="block hover:text-foreground">
                  {site.phones[0].display}
                </a>
                <p className="pt-2 font-display italic text-secondary">{site.motto}</p>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
