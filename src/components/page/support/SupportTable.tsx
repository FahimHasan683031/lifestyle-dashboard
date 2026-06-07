"use client";

import * as React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useRouter, useSearchParams } from "next/navigation";
import { useUpdateMultiSearchParams } from "@/hooks/useUpdateMultiSearchParams";
import DashboardTable from "@/components/shared/table";
import TablePagination from "@/components/shared/table-pagination";
import supportTableColumns from "@/components/tableColumns/supportTableColumns";
import { ISupportTicket } from "@/types/support";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ticketStatuses } from "@/constants/support";
import { myFetch } from "@/utils/myFetch";
import { toast } from "react-hot-toast";
import { Search } from "lucide-react";

interface SupportTableProps {
  tickets: ISupportTicket[];
  filters: {
    status?: string;
    searchTerm?: string;
  };
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
}

const SupportTable = ({ tickets = [], filters, meta }: SupportTableProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const updateMultiSearchParams = useUpdateMultiSearchParams();
  
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  // Search input state
  const [searchValue, setSearchValue] = React.useState(filters?.searchTerm || "");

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
      router.push(`/support?${params.toString()}`);
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [searchValue, router, searchParams]);

  // Handle status updating on PATCH /support/:id
  const handleUpdateStatus = async (id: string, status: string) => {
    toast.loading("Updating support ticket...", { id: "update-status" });
    try {
      const res = await myFetch(`/support/${id}`, {
        method: "PATCH",
        body: { status },
      });
      if (res.success) {
        toast.success("Support ticket updated successfully", { id: "update-status" });
        router.refresh();
      } else {
        toast.error(res.message || "Failed to update support ticket", { id: "update-status" });
      }
    } catch (err) {
      console.error("Error updating ticket status:", err);
      toast.error("Failed to update support ticket", { id: "update-status" });
    }
  };

  // Handle ticket deletion on DELETE /support/:id
  const handleDeleteTicket = async (id: string) => {
    toast.loading("Deleting support ticket...", { id: "delete-ticket" });
    try {
      const res = await myFetch(`/support/${id}`, {
        method: "DELETE",
      });
      if (res.success) {
        toast.success("Support ticket deleted successfully", { id: "delete-ticket" });
        router.refresh();
      } else {
        toast.error(res.message || "Failed to delete support ticket", { id: "delete-ticket" });
      }
    } catch (err) {
      console.error("Error deleting support ticket:", err);
      toast.error("Failed to delete support ticket", { id: "delete-ticket" });
    }
  };

  const table = useReactTable<ISupportTicket>({
    data: tickets || [],
    columns: supportTableColumns as ColumnDef<ISupportTicket>[],
    getRowId: (row) => String(row._id),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    meta: {
      onUpdateStatus: handleUpdateStatus,
      onDelete: handleDeleteTicket,
    },
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
  });

  return (
    <div className="w-full bg-white rounded-xl h-full">
      {/* table top option bar */}
      <section className="flex flex-col md:flex-row justify-between gap-4 items-center pb-5 border-b border-gray-50 mb-4">
        {/* left side: Search Box */}
        <div className="relative w-full max-w-[500px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by user name or email..." 
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full pl-12 pr-4 py-2 bg-gray-50/50 border border-gray-150 rounded-full outline-none focus:ring-1 focus:ring-[#fcd978] text-sm text-gray-600 h-[46px] placeholder:text-gray-400 font-medium"
          />
        </div>
        {/* right side status filter */}
        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <Select
            defaultValue={filters?.status || "All"}
            onValueChange={(value) =>
              updateMultiSearchParams({
                page: null,
                status: value === "All" ? null : value,
              })
            }
          >
            <SelectTrigger className="w-36 gap-2 h-11 rounded-full border-gray-150 text-stone-700 font-medium bg-gray-50/50">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="All" className="font-medium text-stone-600">All Status</SelectItem>
                {ticketStatuses?.map((item, idx) => (
                  <SelectItem key={idx} value={item} className="font-medium text-stone-600 capitalize">
                    {item === "pending" ? "Pending" : item === "resolved" ? "Resolved" : "Ignored"}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </section>

      {/* table and pagination*/}
      <section className="overflow-x-auto no-scrollbar">
        <DashboardTable table={table} columns={supportTableColumns} />
        <TablePagination table={table} meta={meta} />
      </section>
    </div>
  );
};

export default SupportTable;
