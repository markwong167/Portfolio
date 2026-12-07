"use client";

import React, { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "../components/ui/sheet";
import { Button } from "../components/ui/button";
import { Menu as MenuIcon } from "lucide-react";
import { NavItem } from "./Header";
import { useRouter } from "next/navigation";
import { Sun, Moon } from "lucide-react";
import { stonePages } from "../assets/sectionData/stonePages";
export default function MobileNav({
  navItems,
  currentTheme,
  toggleTheme,
}: {
  navItems: NavItem[];
  currentTheme: string;
  toggleTheme: () => void;
}) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <div
          style={{
            backgroundColor: "hsl(var(--header-bg))",
          }}
          className={`sticky top-0 z-50 h-[var(--mobile-header-height)] flex items-center justify-between text-header-text`}
        >
          <Button
            aria-label='Toggle Mobile Navigation'
            variant='ghost'
            size='mobileMenuIcon'
          >
            <MenuIcon />
          </Button>
        </div>
      </SheetTrigger>

      {/* isMobile is already caught in parent */}
      <SheetContent side='top'>
        <div className='flex flex-col items-start w-full max-h-[calc(100svh-5rem)] overflow-y-auto mt-20 gap-10 pb-8'>
          {navItems.map((item) => (
            <Button
              key={item.id}
              aria-label={item.mobileName}
              variant='ghost'
              size='mobileLink'
              onClick={() => {
                setOpen(false);
                if (item.isExternalLink) {
                  window.open(item.link, "_blank");
                } else {
                  router.push(item.link);
                }
              }}
              className='justify-start ml-4 gap-10'
            >
              {item.icon}
              {item.mobileName}
            </Button>
          ))}
          <div className='ml-4 flex flex-col items-start gap-1 w-full'>
            <p className='text-sm font-semibold text-muted-foreground'>
              The story
            </p>
            {stonePages.map((page) => (
              <Button
                key={page.slug}
                variant='ghost'
                className='justify-start h-11 px-2 text-base'
                onClick={() => {
                  setOpen(false);
                  router.push(`/work/${page.slug}/`);
                }}
              >
                {page.stepId}. {page.navName}
              </Button>
            ))}
          </div>
          <button
            aria-label='Toggle Theme'
            onClick={toggleTheme}
            className='flex gap-10 justify-center w-full [&_svg]:size-20 mt-20'
          >
            <Sun className={currentTheme === "light" ? "" : "opacity-30"} />
            <Moon className={currentTheme === "dark" ? "" : "opacity-30"} />
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
