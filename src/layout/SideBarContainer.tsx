"use client";

import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home } from "lucide-react";
import { stonePages } from "../assets/sectionData/stonePages";

// the home page (the Go board) plus one page per stone, in career order
const items = [
  { id: "intro", title: "Introduction", href: "/", icon: Home },
  ...stonePages.map((p) => ({
    id: p.slug,
    title: p.name,
    href: `/work/${p.slug}/`,
    icon: p.icon,
  })),
];

export const SideBarContainer = ({ sidebarOpen }: { sidebarOpen: boolean }) => {
  const pathname = usePathname();
  return (
    <Sidebar variant='sidebar' collapsible='icon'>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className='text-lg text-nowrap mt-2'>
            Mark's Portfolio
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className='gap-3 mt-4'>
              {items.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href.replace(/\/$/, ""));
                return (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton tooltip={item.title} isActive={active} asChild>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className='flex gap-2 text-nowrap [&>svg]:size-6'
                      >
                        <item.icon
                          className={
                            sidebarOpen
                              ? ""
                              : "-translate-x-1 duration-150 ease-in-out"
                          }
                        />
                        <span className='text-lg'>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};
