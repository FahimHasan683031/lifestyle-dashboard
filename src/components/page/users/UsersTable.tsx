/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import * as React from "react";
import {
  ColumnDef,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { ChevronDown, Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import userTableColumns from "@/components/tableColumns/userTableColumn";
import { IUser } from "@/types/user";
import DashboardTable from "@/components/shared/table";
import TablePagination from "@/components/shared/table-pagination";
import { myFetch } from "@/utils/myFetch";

const filterOptions = ["All", "Active", "Block"];

const UsersTable = ({ users = [], filters, meta }: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Search input state
  const [searchValue, setSearchValue] = React.useState(filters?.searchTerm || "");

  // Initial drop-down filter state
  const initialFilter =
    filters?.status === "restricted"
      ? "Block"
      : filters?.status === "active"
      ? "Active"
      : "All";
  const [filter, setFilter] = React.useState(initialFilter);

  // Debounced search query parameter syncing
  React.useEffect(() => {
    const delayDebounce = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (searchValue.trim()) {
        params.set("searchTerm", searchValue.trim());
      } else {
        params.delete("searchTerm");
      }
      params.set("page", "1"); // Reset to first page on search
      router.push(`/users?${params.toString()}`);
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [searchValue, router, searchParams]);

  // Handle status filter updates
  const handleFilterChange = (selectedFilter: string) => {
    setFilter(selectedFilter);
    const params = new URLSearchParams(searchParams.toString());
    
    if (selectedFilter === "Active") {
      params.set("status", "active");
    } else if (selectedFilter === "Block") {
      params.set("status", "restricted");
    } else {
      params.delete("status");
    }
    
    params.set("page", "1"); // Reset to page 1 on filter
    router.push(`/users?${params.toString()}`);
  };

  // Handle user deletion calling DELETE /user/:id (reusable styled DeleteModal handles confirmation)
  const handleDeleteUser = async (id: string) => {
    toast.loading("Deleting user...", { id: "delete-user" });

    try {
      const res = await myFetch(`/user/${id}`, {
        method: "DELETE",
      });

      if (res.success) {
        toast.success("User deleted successfully", { id: "delete-user" });
        router.refresh();
      } else {
        toast.error(res.message || res.error || "Failed to delete user", { id: "delete-user" });
      }
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error("An unexpected error occurred. Please try again.", { id: "delete-user" });
    }
  };

  // Handle blocking and activating (unblocking) users calling PATCH /user/status/:id
  const handleToggleBlock = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === "restricted" ? "active" : "restricted";
    const toastMsg = newStatus === "restricted" ? "Blocking user..." : "Activating user...";
    const successMsg = newStatus === "restricted" ? "User blocked successfully" : "User activated successfully";

    toast.loading(toastMsg, { id: "toggle-status" });

    try {
      const res = await myFetch(`/user/status/${id}`, {
        method: "PATCH",
        body: { status: newStatus },
      });

      if (res.success) {
        toast.success(successMsg, { id: "toggle-status" });
        router.refresh();
      } else {
        toast.error(res.message || res.error || "Failed to update user status", { id: "toggle-status" });
      }
    } catch (error) {
      console.error("Error toggling user status:", error);
      toast.error("An unexpected error occurred. Please try again.", { id: "toggle-status" });
    }
  };

  // Build the react-table instance with dynamic data and delete meta hook
  const table = useReactTable<IUser>({
    data: users,
    columns: userTableColumns as ColumnDef<IUser>[],
    getRowId: (row) => row._id,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    meta: {
      onDelete: handleDeleteUser,
      onToggleBlock: handleToggleBlock,
    },
  });

  return (
    <div className="w-full flex flex-col gap-6 animate-fadeIn h-full pb-10">
      
      {/* Top action bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        
        {/* Search */}
        <div className="relative w-full max-w-[800px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search Here..." 
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full pl-12 pr-4 py-2 bg-white rounded-full outline-none focus:ring-1 focus:ring-[#fcd978] text-sm text-gray-600 h-[50px] placeholder:text-gray-400 shadow-[0_2px_15px_rgb(0,0,0,0.02)]"
          />
        </div>

        {/* Filter Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              className="capitalize border border-gray-100 text-gray-600 bg-white h-[50px] px-6 gap-4 w-[140px] justify-between font-medium shadow-[0_2px_15px_rgb(0,0,0,0.02)] rounded-lg"
            >
              {filter}
              <ChevronDown className="h-4 w-4 text-gray-500" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-[140px]">
            {filterOptions.map((item) => (
              <DropdownMenuItem
                key={item}
                onClick={() => handleFilterChange(item)}
                className="cursor-pointer"
              >
                {item}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

      </div>

      {/* Table Section */}
      <div className="w-full bg-white rounded-2xl shadow-[0_4px_30px_rgb(0,0,0,0.02)] overflow-hidden">
        <DashboardTable table={table} columns={userTableColumns} headerClassName="bg-[#FFFDF9] text-[#6F4E37] font-bold border-b-0" />
      </div>
      
      {/* Pagination */}
      <div className="flex justify-center w-full">
        <TablePagination table={table} meta={meta} />
      </div>

    </div>
  );
};

export default UsersTable;
