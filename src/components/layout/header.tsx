"use client";

import Link from "next/link";
import { Bot, Menu, Mountain } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "./theme-toggle";
import { useLanguage } from "../providers/language-provider";
import { LanguageSwitcher } from "./language-switcher";

export function Header() {
  const { t } = useLanguage();
  const navLinks = [
    { href: "/audio", label: t("audio_recognition") },
    { href: "/video", label: t("video_recognition") },
    { href: "/translate", label: t("translator") },
    { href: "/community", label: t("community") },
    { href: "/screening", label: "Screening Test" },
    { href: "/resources", label: t("resource_hub") },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Bot className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block">
              OpenMindHub
            </span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground/80 text-foreground/60"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <Link href="/" passHref>
                <DropdownMenuItem>Home</DropdownMenuItem>
              </Link>
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} passHref>
                  <DropdownMenuItem>{link.label}</DropdownMenuItem>
                </Link>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Link href="/" className="md:hidden flex items-center space-x-2 mx-auto">
            <Bot className="h-6 w-6 text-primary" />
            <span className="font-bold">OpenMindHub</span>
        </Link>


        <div className="flex flex-1 items-center justify-end space-x-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <Button asChild>
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
