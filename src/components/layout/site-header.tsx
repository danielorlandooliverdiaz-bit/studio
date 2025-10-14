
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Newspaper, Send, UserCog, Menu, FileText, Briefcase, LogOut, BookUser } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { ThemeToggle } from "../theme-toggle";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import * as React from "react";
import { KerktLogo } from "../KerktLogo";
import { useApp } from "@/components/layout/app-gate";
import { SessionTimer } from "./session-timer";


const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/projects", label: "Projects", icon: Briefcase },
  { href: "/blog", label: "Blog", icon: Newspaper },
  { href: "/resume", label: "Resume", icon: FileText },
  { href: "/guestbook", label: "Guestbook", icon: BookUser },
  { href: "/contact", label: "Contact", icon: Send },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [isSheetOpen, setIsSheetOpen] = React.useState(false);
  const { userRole, logout } = useApp();


  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 no-print">
      <div className="container flex h-16 items-center">
        <Link
          href="/"
          className="mr-6 flex items-center space-x-2 font-headline"
        >
          <KerktLogo className="h-6 w-6 text-primary" />
          <span className="font-bold">Kerkt</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "transition-colors hover:text-primary text-glow",
                pathname === link.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {`// ${link.label}`}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2">
           <SessionTimer />
          <div className="hidden md:flex items-center space-x-2">
            <ThemeToggle />
            {userRole === 'admin' && (
              <Button variant="ghost" size="icon" asChild>
                <Link href="/admin">
                  <UserCog className="h-5 w-5" />
                  <span className="sr-only">Admin Panel</span>
                </Link>
              </Button>
            )}
            <Button variant="ghost" size="icon" onClick={logout}>
                <LogOut className="h-5 w-5" />
                <span className="sr-only">Logout</span>
            </Button>
          </div>
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-background/95 backdrop-blur p-0">
              <SheetHeader className="p-6 pb-0">
                <SheetTitle>
                    <Link
                    href="/"
                    className="flex items-center space-x-2 font-headline"
                    onClick={() => setIsSheetOpen(false)}
                    >
                    <KerktLogo className="h-6 w-6 text-primary" />
                    <span className="font-bold text-glow">Kerkt</span>
                    </Link>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col h-full p-6 pt-4">
                <nav className="flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <SheetClose key={link.href} asChild>
                      <Link
                        href={link.href}
                        className={cn(
                          "flex items-center space-x-3 rounded-md px-3 py-2 text-lg font-medium transition-colors hover:bg-accent",
                          pathname === link.href
                            ? "text-primary bg-accent"
                            : "text-muted-foreground"
                        )}
                        onClick={() => setIsSheetOpen(false)}
                      >
                        <link.icon className="h-5 w-5" />
                        <span>{link.label}</span>
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
                <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <ThemeToggle />
                        {userRole === 'admin' && (
                          <SheetClose asChild>
                            <Button variant="ghost" size="icon" asChild>
                                <Link href="/admin" onClick={() => setIsSheetOpen(false)}>
                                    <UserCog className="h-5 w-5" />
                                    <span className="sr-only">Admin Panel</span>
                                </Link>
                            </Button>
                          </SheetClose>
                        )}
                        <Button variant="ghost" size="icon" onClick={() => {
                            logout();
                            setIsSheetOpen(false);
                        }}>
                            <LogOut className="h-5 w-5" />
                            <span className="sr-only">Logout</span>
                        </Button>
                    </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
