"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { MapPin, BedDouble, UtensilsCrossed, Search, ListTodo, Loader2, Plane, Home } from "lucide-react";
import { useState, useEffect, useTransition } from "react";

import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import { Input } from "@/components/ui/input";

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard/places", label: "Places", icon: MapPin },
  { href: "/dashboard/planner", label: "Trip Planner", icon: ListTodo },
  { href: "/dashboard/rooms", label: "Book Rooms", icon: BedDouble },
  { href: "/dashboard/food", label: "Book Food", icon: UtensilsCrossed },
  { href: "/dashboard/flights", label: "Book Flights", icon: Plane },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [isPending, startTransition] = useTransition();


  useEffect(() => {
    // To keep search input in sync with URL on back/forward navigation
    setSearchQuery(searchParams.get("q") || "");
  }, [searchParams]);
  
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    startTransition(() => {
      const params = new URLSearchParams(window.location.search);
      if (query) {
        params.set("q", query);
      } else {
        params.delete("q");
      }
      // Only push to router if we are on the dashboard, otherwise the search bar can be used to navigate there
      const newPath = `/dashboard/places?${params.toString()}`;
      router.push(newPath);
    });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/dashboard">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => {
              const isActive = (link.href === "/" && pathname === "/") || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="relative ml-auto flex-1 md:grow-0">
            {isPending ? <Loader2 className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground animate-spin" /> : <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />}
            <Input
              type="search"
              placeholder="Search places..."
              className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
              value={searchQuery}
              onChange={handleSearch}
            />
          </div>
      </div>
    </header>
  );
}
