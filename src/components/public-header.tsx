"use client";

import Link from "next/link";
import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { Logo } from "@/components/logo";
import { MapPin, BedDouble, UtensilsCrossed, LogIn, Menu, Search, ListTodo, Plane, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Input } from "./ui/input";
import { useRouter } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard/places", label: "Places", icon: MapPin },
  { href: "/dashboard/planner", label: "Trip Planner", icon: ListTodo },
  { href: "/dashboard/rooms", label: "Book Rooms", icon: BedDouble },
  { href: "/dashboard/food", label: "Book Food", icon: UtensilsCrossed },
  { href: "/dashboard/flights", label: "Book Flights", icon: Plane },
];

export function PublicHeader() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/dashboard/places?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 gap-4">
        <Link href="/">
          <Logo />
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden items-center gap-4 md:flex">
          <Menubar className="border-none bg-transparent">
            {navLinks.map((link) => (
               <MenubarMenu key={link.href}>
                <Link href={link.href}>
                    <MenubarTrigger className="cursor-pointer text-muted-foreground hover:text-foreground">
                        <link.icon className="mr-2 h-4 w-4" /> {link.label}
                    </MenubarTrigger>
                </Link>
            </MenubarMenu>
            ))}
          </Menubar>
        </div>

        <div className="flex items-center gap-2 ml-auto">
          <form onSubmit={handleSearch} className="relative flex-1 md:grow-0">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search places..."
              className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[320px]"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
          <div className="hidden md:flex">
            <Button asChild>
              <Link href="/login">
                <LogIn className="mr-2 h-4 w-4" />
                Login
              </Link>
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="mt-8 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-2 text-lg font-medium text-muted-foreground transition-colors hover:text-primary"
                  >
                    <link.icon className="h-5 w-5" />
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/login"
                  className="flex items-center gap-2 text-lg font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  <LogIn className="h-5 w-5" />
                  Login
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
