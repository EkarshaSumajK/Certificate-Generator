"use client";

import { UserButton, useUser } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/theme-toggle";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Navbar() {
  const { isSignedIn, user } = useUser();
  const pathname = usePathname();
  const isDashboard = pathname?.startsWith('/dashboard');

  const navLinks = isDashboard && isSignedIn ? [
    { href: '/dashboard', label: 'Overview', exact: true },
    { href: '/dashboard/upload-csv', label: 'CSV Data', exact: false },
    { href: '/dashboard/upload-template', label: 'Template', exact: false },
    { href: '/dashboard/editor', label: 'Editor', exact: false },
  ] : [];

  const isActive = (href: string, exact: boolean) => {
    if (exact) return pathname === href;
    return pathname?.startsWith(href);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">

          {/* Brand */}
          <div className="flex items-center gap-8">
            <Link
              href={isSignedIn ? "/dashboard" : "/"}
              className="flex items-center gap-2 group"
            >
              <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center shadow-sm">
                <svg
                  className="w-4 h-4 text-primary-foreground"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <span className="text-[15px] font-semibold text-foreground tracking-tight">
                CertGen
              </span>
            </Link>

            {/* Dashboard nav links */}
            {navLinks.length > 0 && (
              <div className="hidden md:flex items-center gap-1">
                {navLinks.map((link) => (
                  <Link key={link.href} href={link.href}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`h-8 px-3 text-[13px] rounded-md transition-colors ${
                        isActive(link.href, link.exact)
                          ? 'bg-accent text-accent-foreground font-medium'
                          : 'text-muted-foreground hover:text-foreground hover:bg-accent/60'
                      }`}
                    >
                      {link.label}
                    </Button>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {isSignedIn ? (
              <>
                <span className="hidden sm:inline-block text-[13px] text-muted-foreground mr-1">
                  {user?.firstName}
                </span>
                <UserButton
                  appearance={{
                    elements: {
                      avatarBox: "w-7 h-7"
                    }
                  }}
                />
              </>
            ) : (
              <>
                <Link href="/sign-in">
                  <Button variant="ghost" size="sm" className="h-8 px-3 text-[13px] text-muted-foreground hover:text-foreground">
                    Sign in
                  </Button>
                </Link>
                <Link href="/sign-up">
                  <Button size="sm" className="h-8 px-3 text-[13px] shadow-sm">
                    Get started
                  </Button>
                </Link>
              </>
            )}
            <div className="w-px h-4 bg-border mx-1" />
            <ModeToggle />
          </div>
        </div>
      </div>
    </nav>
  );
}
