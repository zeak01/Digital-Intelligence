"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Settings,
  Shield,
  User as UserIcon,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "./theme-toggle";
import type { UserProfile } from "@/types/domain";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/threats", label: "Cyber Threats" },
  { href: "/news", label: "Intelligence News" },
  { href: "/academy", label: "Learning Academy" },
  { href: "/flashcards", label: "Flashcards" },
  { href: "/glossary", label: "Knowledge Library" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({ user }: { user: UserProfile | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [profileOpen, setProfileOpen] = React.useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(`/glossary?q=${encodeURIComponent(q)}`);
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setProfileOpen(false);
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#168BFF] rounded-lg"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#071426] to-[#0B1F38] border border-[#168BFF]/40 shadow-sm">
            <Shield className="h-5 w-5 text-[#19D3E5]" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-wider uppercase text-foreground leading-none">
              Digital Intelligence
            </span>
            <span className="text-[10px] font-medium text-muted-foreground tracking-wide hidden sm:block mt-0.5">
              Cyber Education & Threat Centre
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Main navigation"
          className="hidden xl:flex items-center gap-1"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap",
                  active
                    ? "bg-[#168BFF]/10 text-[#168BFF]"
                    : "text-muted-foreground hover:text-foreground hover:bg-surface"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open search"
            onClick={() => setSearchOpen((prev) => !prev)}
            className="h-9 w-9 rounded-lg border border-border/60 bg-surface/60 hover:bg-surface"
          >
            <Search className="h-4 w-4" />
          </Button>

          <ThemeToggle />

          {user ? (
            <div className="relative hidden sm:block">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setProfileOpen((p) => !p)}
                className="gap-2 rounded-lg"
                aria-expanded={profileOpen}
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#168BFF]/15 text-[#168BFF] text-xs font-bold">
                  {user.fullName.charAt(0).toUpperCase()}
                </span>
                <span className="max-w-[110px] truncate">{user.fullName}</span>
              </Button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-border bg-surface-elevated p-2 shadow-lg">
                  <div className="px-3 py-2 border-b border-border/70 mb-1">
                    <p className="text-xs font-semibold text-foreground truncate">
                      {user.fullName}
                    </p>
                    <p className="text-[11px] text-muted-foreground truncate">
                      {user.email} · {user.role.toUpperCase()}
                    </p>
                  </div>
                  <Link
                    href="/dashboard"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-surface"
                  >
                    <LayoutDashboard className="h-4 w-4 text-[#168BFF]" />
                    Learning Dashboard
                  </Link>
                  {(user.role === "admin" || user.role === "editor") && (
                    <Link
                      href="/admin"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-surface"
                    >
                      <Settings className="h-4 w-4 text-[#19D3E5]" />
                      Admin CMS
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-500 hover:bg-red-500/10 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button size="sm" asChild>
                <Link href="/register">Register</Link>
              </Button>
            </div>
          )}

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="xl:hidden h-9 w-9"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-border bg-surface/95 px-4 py-3">
          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto flex max-w-2xl items-center gap-2"
          >
            <Input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cybersecurity terms, threats, or topics (e.g. Phishing, Ransomware, SIEM)..."
              aria-label="Search platform"
              autoFocus
            />
            <Button type="submit" size="sm">
              Search
            </Button>
          </form>
        </div>
      )}

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-border bg-background px-4 py-4 space-y-2">
          <nav aria-label="Mobile navigation" className="grid grid-cols-1 gap-1">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "px-3 py-2.5 rounded-lg text-sm font-medium",
                    active
                      ? "bg-[#168BFF]/10 text-[#168BFF]"
                      : "text-foreground hover:bg-surface"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-border flex flex-wrap gap-2">
            {user ? (
              <>
                <Button variant="outline" size="sm" asChild className="flex-1">
                  <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                    <UserIcon className="h-4 w-4" />
                    Dashboard
                  </Link>
                </Button>
                {(user.role === "admin" || user.role === "editor") && (
                  <Button variant="outline" size="sm" asChild className="flex-1">
                    <Link href="/admin" onClick={() => setMobileOpen(false)}>
                      Admin CMS
                    </Link>
                  </Button>
                )}
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleLogout}
                  className="w-full"
                >
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" size="sm" asChild className="flex-1">
                  <Link href="/login" onClick={() => setMobileOpen(false)}>
                    Login
                  </Link>
                </Button>
                <Button size="sm" asChild className="flex-1">
                  <Link href="/register" onClick={() => setMobileOpen(false)}>
                    Register
                  </Link>
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
