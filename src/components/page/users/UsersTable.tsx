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

const filterOptions = ["All", "Active", "Block"];

const UsersTable = ({ users = [], filters, meta }: any) => {
  const [filter, setFilter] = React.useState("Active");

  // Mock table with exactly 7 rows just for visual consistency with design
  const table = useReactTable<IUser>({
    data: Array.from({ length: 7 }).map((_, i) => ({ ...users[0], _id: String(i) })) as any,
    columns: userTableColumns as ColumnDef<IUser>[],
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <div className="w-full flex flex-col gap-6 animate-fadeIn h-full pb-10">
      
      {/* Top action bar (floating on grey bg) */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        
        {/* Search */}
        <div className="relative w-full max-w-[800px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search Here..." 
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
                onClick={() => setFilter(item)}
                className="cursor-pointer"
              >
                {item}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

      </div>

      {/* Table Section (Inside white card) */}
      <div className="w-full bg-white rounded-2xl shadow-[0_4px_30px_rgb(0,0,0,0.02)] overflow-hidden">
        <DashboardTable table={table} columns={userTableColumns} headerClassName="bg-[#FFFDF9] text-[#6F4E37] font-bold border-b-0" />
      </div>
      
      {/* Pagination (floating on grey bg) */}
      <div className="flex justify-center w-full">
        <TablePagination table={table} meta={{ page: 1, totalPage: 10, total: 100 }} />
      </div>

    </div>
  );
};

export default UsersTable;
