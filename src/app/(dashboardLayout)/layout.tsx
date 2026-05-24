/* eslint-disable @typescript-eslint/no-unused-vars */
import DashboardBreadcrumb from "@/components/layout/dashboard/navbar/dashboard-breadcrumb";
import NavUserWrapper from "@/components/layout/dashboard/navbar/nav-user-wrapper";
import { AppSidebar } from "@/components/layout/dashboard/sidebar/app-sidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import Link from "next/link";
import Image from "next/image";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider className="no-scrollbar flex-col min-h-screen w-full relative">
      {/* Global Header */}
      <header className="sticky top-0 flex h-[80px] items-center justify-between px-4 md:px-8 bg-white shadow-[0_4px_30px_rgb(0,0,0,0.02)] shrink-0 z-50">
        <div className="flex items-center gap-4">
          <SidebarTrigger className="xl:hidden" />
          <Link href="/">
            <div className="relative w-[130px] h-[40px] md:w-[150px] md:h-[45px] flex items-center shrink-0">
              <Image src="/logo.png" alt="logo" fill className="object-contain" priority />
            </div>
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <NavUserWrapper />
        </div>
      </header>
      
      {/* Main layout below header */}
      <div className="flex flex-1 w-full">
        {/* dashboard sidebar */}
        <AppSidebar className="!top-[80px] !h-[calc(100svh-80px)] bg-white border-r z-40" />
        
        <SidebarInset className="bg-[#f5f6fa] p-4 md:p-8 overflow-y-auto">
          {/* dashboard content */}
          <div className="rounded-xl flex-1">{children}</div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
