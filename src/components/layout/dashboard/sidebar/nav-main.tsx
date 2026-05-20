/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavMain({
  items,
}: {
  items: {
    title: string;
    url: string;
    icon?: LucideIcon;
    isActive?: boolean;
    items?: {
      title: string;
      url: string;
    }[];
  }[];
}) {
  const pathname = usePathname();

  return (
    <SidebarGroup className="gap-2">
      <SidebarMenu>
        {items.map((item) => {
          const isActive = item.url === pathname;

          return (
            <Link href={item.url} key={item.title}>
              <SidebarMenuItem>
                <SidebarMenuButton
                  tooltip={item.title}
                  className={`h-12 px-4 rounded-lg font-medium transition-colors ${
                    isActive
                      ? "bg-[#fcd978] text-[#333333] hover:bg-[#fbd38d]"
                      : "text-[#666666] hover:bg-gray-100 hover:text-[#333333]"
                  }`}
                >
                  {item.icon && (
                    <span className="icon mr-2">
                      <item.icon className="h-5 w-5" />
                    </span>
                  )}
                  <span className="text-[15px]">{item.title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </Link>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
