/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IUser } from "@/types/user";
import { ColumnDef } from "@tanstack/react-table";
import { Trash2, ShieldAlert, ShieldCheck } from "lucide-react";
import Image from "next/image";
import DeleteModal from "@/components/modals/DeleteModal";

const columns: ColumnDef<IUser>[] = [
  {
    accessorKey: "id",
    header: "Id",
    cell: ({ row }) => {
      const idStr = (row.index + 1).toString().padStart(2, '0');
      return <p className="px-2 font-medium text-[#737373]">{idStr}</p>;
    },
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => {
      const item = row.original as any;
      
      // Strict data loading: only use values if they exist, do not use mockup fallbacks
      let fullName = "";
      if (item?.fullName) {
        fullName = item.fullName;
      } else if (item?.firstName) {
        fullName = `${item.firstName} ${item.lastName || ""}`.trim();
      }

      const avatarUrl = item?.image || item?.photo;

      return (
        <div className="flex items-center gap-3 px-2">
          <div className="h-8 w-8 rounded-full overflow-hidden relative bg-gray-100 shrink-0 flex items-center justify-center border border-gray-100">
            {avatarUrl ? (
              <Image src={avatarUrl} alt="avatar" fill className="object-cover" />
            ) : (
              <svg className="w-full h-full text-gray-400 bg-gray-100 p-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            )}
          </div>
          <span className="font-medium text-[#737373]">{fullName}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => {
      const item = row.original as any;
      // Do not use mockup fallbacks for email
      return <p className="px-2 text-[#737373]">{item?.email || ""}</p>;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const item = row.original as any;
      const status = item?.status || "active";
      const isRestricted = status === "restricted";

      return (
        <div className="px-2">
          <Badge
            className={`shadow-none rounded-md px-4 py-1 font-medium text-white border-0 ${
              isRestricted
                ? "bg-[#EF4444] hover:bg-[#EF4444]/90"
                : "bg-[#10B981] hover:bg-[#10B981]/90"
            }`}
          >
            {isRestricted ? "Blocked" : "Active"}
          </Badge>
        </div>
      );
    },
  },
  {
    id: "actions",
    enableHiding: false,
    header: "Action",
    cell: ({ row, table }) => {
      const item = row.original as any;
      const { onDelete, onToggleBlock } = (table.options.meta as any) || {};
      const status = item?.status || "active";
      const isRestricted = status === "restricted";

      return (
        <div className="flex items-center gap-2 px-2">
          {/* Block / Unblock Action Button */}
          {isRestricted ? (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onToggleBlock?.(item._id || item.id, status)}
              className="text-[#10B981] hover:text-[#10B981] hover:bg-green-50 shrink-0"
              title="Activate User"
            >
              <ShieldCheck className="h-5 w-5" />
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onToggleBlock?.(item._id || item.id, status)}
              className="text-[#F59E0B] hover:text-[#F59E0B] hover:bg-amber-50 shrink-0"
              title="Block User"
            >
              <ShieldAlert className="h-5 w-5" />
            </Button>
          )}

          {/* Reusable Delete Modal Integration */}
          <DeleteModal
            itemId={item._id || item.id}
            action={onDelete}
            triggerBtn={
              <Button
                variant="ghost"
                size="icon"
                className="text-[#EF4444] hover:text-[#EF4444] hover:bg-red-50 shrink-0"
                title="Delete User"
              >
                <Trash2 className="h-5 w-5" />
              </Button>
            }
            title="Delete User"
            description="Are you absolutely sure you want to permanently delete this user? This action cannot be undone."
            actionBtnText="Delete"
          />
        </div>
      );
    },
  },
];

export default columns;
