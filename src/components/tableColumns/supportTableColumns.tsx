"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ColumnDef, Row, Table } from "@tanstack/react-table";
import { Eye, Trash2, Calendar, Loader2, Image as ImageIcon } from "lucide-react";
import { ISupportTicket } from "@/types/support";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import DeleteModal from "@/components/modals/DeleteModal";
import { config } from "@/config/env-config";

// ActionCell component holding local state for controlled Radix Dialog
const ActionCell = ({ row, table }: { row: Row<ISupportTicket>; table: Table<ISupportTicket> }) => {
  const item = row.original;
  const meta = table.options.meta as {
    onUpdateStatus?: (id: string, status: string) => Promise<void>;
    onDelete?: (id: string) => Promise<void>;
  } | undefined;
  const { onUpdateStatus, onDelete } = meta || {};
  const [isOpen, setIsOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleUpdate = async (status: 'resolved' | 'ignored' | 'pending') => {
    setIsUpdating(true);
    if (onUpdateStatus) {
      await onUpdateStatus(item._id.toString(), status);
    }
    setIsUpdating(false);
    setIsOpen(false);
  };

  const user = item.user as unknown as { fullName?: string; email?: string; image?: string } | undefined;
  const name = user?.fullName || "User";
  const email = user?.email || "No Email";
  const avatarUrl = user?.image ? (user.image.startsWith("http") ? user.image : `${config.serverURL}${user.image}`) : null;
  const imageUrl = item.image ? (item.image.startsWith("http") ? item.image : `${config.serverURL}${item.image}`) : null;

  return (
    <div className="flex items-center justify-center gap-2">
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button variant="ghost" size="icon" className="text-gray-500 hover:text-stone-700 hover:bg-stone-50 h-8 w-8 rounded-lg" title="View Ticket Details">
            <Eye className="h-4.5 w-4.5" />
          </Button>
        </DialogTrigger>
        <DialogContent hideClose className="p-0 border-0 rounded-2xl w-[90vw] max-w-[550px] bg-white shadow-2xl overflow-visible">
          {/* Custom Close Button overlapping top border */}
          <button 
            onClick={() => setIsOpen(false)}
            className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 bg-white border border-gray-100 rounded-full flex items-center justify-center text-[#EF4444] shadow-md hover:bg-gray-50 z-50 transition-colors font-bold"
          >
            ✕
          </button>

          <div className="p-8 pb-10 pt-12 text-stone-700 flex flex-col gap-6">
            <div className="flex justify-between items-start border-b border-gray-100 pb-4">
              <div className="max-w-[75%]">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-gray-400 bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-md">
                  Ticket Details
                </span>
                <h3 className="text-xl font-bold text-[#6F4E37] mt-3 leading-tight truncate">{item.title}</h3>
              </div>
              <Badge
                className={`capitalize font-semibold shadow-none rounded-md px-3 py-1 text-xs border-0 shrink-0 ${
                  item.status === "pending"
                    ? "bg-[#FEF3C7] text-[#D97706]"
                    : item.status === "resolved"
                    ? "bg-[#D1FAE5] text-[#059669]"
                    : "bg-[#F3F4F6] text-[#4B5563]"
                }`}
              >
                {item.status}
              </Badge>
            </div>

            {/* User detail plate */}
            <div className="bg-gray-50/50 border border-gray-100 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden relative bg-gray-200 shrink-0 border border-white shadow-sm flex items-center justify-center">
                {avatarUrl ? (
                  <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover" />
                ) : (
                  <svg className="w-full h-full text-gray-400 bg-gray-100 p-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                )}
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-stone-800 text-sm">{name}</span>
                <span className="text-xs text-gray-500 font-medium">{email}</span>
              </div>
              <div className="ml-auto text-right flex flex-col items-end">
                <span className="text-[11px] font-bold text-gray-400 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {new Date(item.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>

            {/* Ticket description */}
            <div className="flex flex-col gap-2">
              <span className="block font-bold text-gray-800 text-sm">Message</span>
              <p className="text-sm text-gray-600 bg-gray-50/30 border border-gray-100 rounded-xl p-4 leading-relaxed max-h-48 overflow-y-auto no-scrollbar font-medium">
                {item.description}
              </p>
            </div>

            {/* Screenshot attachment */}
            {imageUrl && (
              <div className="flex flex-col gap-2">
                <span className="block font-bold text-gray-800 text-sm flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4 text-stone-500" />
                  Screenshot Attachment
                </span>
                <div className="border border-gray-100 rounded-xl overflow-hidden max-h-40 bg-gray-50/30 flex justify-center items-center p-2 relative group/image">
                  <img 
                    src={imageUrl} 
                    alt="Attachment" 
                    className="max-h-36 max-w-full object-contain filter drop-shadow-md rounded-lg" 
                  />
                  <a 
                    href={imageUrl} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="absolute inset-0 bg-[#6F4E37]/30 opacity-0 group-hover/image:opacity-100 flex items-center justify-center transition-opacity duration-200 text-white font-bold text-xs rounded-xl"
                  >
                    View Full Image
                  </a>
                </div>
              </div>
            )}

            {/* Actions Footer */}
            <div className="flex items-center gap-3 border-t border-gray-100 pt-5 mt-2">
              <div className="flex items-center gap-2">
                <DeleteModal
                  itemId={item._id.toString()}
                  action={async (id) => {
                    if (onDelete) await onDelete(id);
                    setIsOpen(false);
                  }}
                  triggerBtn={
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-red-500 hover:text-red-700 hover:bg-red-50 h-10 w-10 border border-gray-100 rounded-xl shrink-0 bg-white shadow-sm transition-all"
                      title="Delete Ticket"
                    >
                      <Trash2 className="h-4.5 w-4.5" />
                    </Button>
                  }
                  title="Delete Support Ticket"
                  description={`Are you absolutely sure you want to permanently delete this support ticket? This action cannot be undone.`}
                  actionBtnText="Delete"
                />
              </div>

              <div className="ml-auto flex items-center gap-2">
                {item.status === "pending" && (
                  <Button
                    onClick={() => handleUpdate("resolved")}
                    disabled={isUpdating}
                    className="h-10 rounded-xl bg-[#6F4E37] hover:bg-[#6F4E37]/90 text-white font-bold px-5 text-xs transition-all hover:shadow-md"
                  >
                    {isUpdating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Mark Resolved"}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// Table Column Definition
const supportTableColumns: ColumnDef<ISupportTicket>[] = [
  {
    id: "slNo",
    header: () => <div className="text-center font-bold">Sl. No</div>,
    cell: ({ row }) => {
      const indexStr = (row.index + 1).toString().padStart(2, '0');
      return <p className="text-center font-medium text-stone-500">{indexStr}</p>;
    },
  },
  {
    accessorKey: "user",
    header: () => <div className="font-bold">User</div>,
    cell: ({ row }) => {
      const item = row.original;
      const user = item?.user as unknown as { fullName?: string; email?: string; image?: string } | undefined;
      const name = user?.fullName || "User";
      const email = user?.email || "No Email";
      const avatarUrl = user?.image ? (user.image.startsWith("http") ? user.image : `${config.serverURL}${user.image}`) : null;
      return (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full overflow-hidden relative bg-gray-100 shrink-0 border border-gray-100 flex items-center justify-center">
            {avatarUrl ? (
              <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover" />
            ) : (
              <svg className="w-full h-full text-gray-400 bg-gray-100 p-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            )}
          </div>
          <div className="flex flex-col">
            <span className="font-medium text-stone-700 text-sm leading-tight">{name}</span>
            <span className="text-xs text-gray-400 leading-tight mt-0.5">{email}</span>
          </div>
        </div>
      );
    },
  },
  {
    accessorKey: "title",
    header: () => <div className="font-bold">Subject</div>,
    cell: ({ row }) => {
      const item = row.original;
      return <span className="font-medium text-stone-700 truncate max-w-[200px] block">{item.title}</span>;
    },
  },
  {
    accessorKey: "createdAt",
    header: () => <div className="text-center font-bold">Created</div>,
    cell: ({ row }) => {
      const item = row.original;
      return (
        <p className="text-center text-stone-500 font-medium text-sm">
          {new Date(item.createdAt).toLocaleDateString()}
        </p>
      );
    },
  },
  {
    accessorKey: "status",
    header: () => <div className="text-center font-bold">Status</div>,
    cell: ({ row }) => {
      const item = row.original;
      const status = item.status;
      return (
        <div className="flex justify-center">
          <Badge
            className={`capitalize font-semibold shadow-none rounded-md px-3.5 py-1 text-xs border-0 ${
              status === "pending"
                ? "bg-[#FEF3C7] text-[#D97706] hover:bg-[#FEF3C7]"
                : status === "resolved"
                ? "bg-[#D1FAE5] text-[#059669] hover:bg-[#D1FAE5]"
                : "bg-[#F3F4F6] text-[#4B5563] hover:bg-[#F3F4F6]"
            }`}
          >
            {status}
          </Badge>
        </div>
      );
    },
  },
  {
    id: "actions",
    enableHiding: false,
    header: () => <div className="text-center font-bold">Action</div>,
    cell: ({ row, table }) => <ActionCell row={row} table={table} />,
  },
];

export default supportTableColumns;
