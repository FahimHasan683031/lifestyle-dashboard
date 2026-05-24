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

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import subscriberTableColumns from "@/components/tableColumns/subscriberTableColumns";
import { ISubscriber } from "@/types/subscriber";
import DashboardTable from "@/components/shared/table";
import TablePagination from "@/components/shared/table-pagination";

const filterOptions = ["All", "Active", "Expire"];

interface SubscribersTableProps {
  subscribers: ISubscriber[];
  filters?: {
    searchTerm?: string;
    status?: string;
  };
  meta: {
    page: number;
    totalPage: number;
    total: number;
  };
}

const SubscribersTable = ({ subscribers = [], filters, meta }: SubscribersTableProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Search input state initialized from query params
  const [searchValue, setSearchValue] = React.useState(filters?.searchTerm || "");

  // Initial status filter state
  const initialFilter =
    filters?.status === "restricted"
      ? "Expire"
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
      params.set("page", "1"); // Reset to page 1 on search
      router.push(`/subscribers?${params.toString()}`);
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [searchValue, router, searchParams]);

  // Handle status filter updates
  const handleFilterChange = (selectedFilter: string) => {
    setFilter(selectedFilter);
    const params = new URLSearchParams(searchParams.toString());
    
    if (selectedFilter === "Active") {
      params.set("status", "active");
    } else if (selectedFilter === "Expire") {
      params.set("status", "restricted");
    } else {
      params.delete("status");
    }
    
    params.set("page", "1"); // Reset to page 1 on filter
    router.push(`/subscribers?${params.toString()}`);
  };

  // Set up React Table
  const table = useReactTable<ISubscriber>({
    data: subscribers,
    columns: subscriberTableColumns as ColumnDef<ISubscriber>[],
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <div className="w-full flex flex-col gap-6 animate-fadeIn h-full pb-10">
      
      {/* Top action bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        
        {/* Search Input */}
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
        <DashboardTable 
          table={table} 
          columns={subscriberTableColumns} 
          headerClassName="bg-[#FFFDF9] text-[#6F4E37] font-bold border-b-0" 
        />
      </div>
      
      {/* Pagination */}
      <div className="flex justify-center w-full">
        <TablePagination 
          table={table} 
          meta={meta} 
        />
      </div>

    </div>
  );
};

export default SubscribersTable;
