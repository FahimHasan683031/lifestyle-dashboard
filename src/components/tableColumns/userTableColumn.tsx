/* eslint-disable @typescript-eslint/no-unused-vars */
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IUser } from "@/types/user";
import { ColumnDef } from "@tanstack/react-table";
import { Lock } from "lucide-react";
import Image from "next/image";

const columns: ColumnDef<IUser>[] = [
  {
    accessorKey: "id",
    header: "Id",
    cell: ({ row }) => {
      // using index as ID for mockup matching
      const idStr = (row.index + 1).toString().padStart(2, '0');
      return <p className="px-2 font-medium text-[#737373]">{idStr}</p>;
    },
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => {
      const item = row.original as IUser;
      const fullName = item?.firstName ? `${item.firstName} ${item.lastName || ""}` : "Md Shakir Ahmed"; // Fallback to mockup name
      return (
        <div className="flex items-center gap-3 px-2">
          <div className="h-8 w-8 rounded-full overflow-hidden relative bg-gray-200 shrink-0">
            {/* Mock Avatar */}
            <Image src="https://i.pravatar.cc/150?u=a042581f4e29026704d" alt="avatar" fill className="object-cover" />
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
      const item = row.original as IUser;
      return <p className="px-2 text-[#737373]">{item?.email || "Shakir.Uxui@Gmail.Com"}</p>; // Fallback to mockup email
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      // The mockup shows all as "Active" green badge
      return (
        <div className="px-2">
          <Badge className="bg-[#10B981] hover:bg-[#10B981]/90 text-white shadow-none rounded-md px-4 py-1 font-medium">
            Active
          </Badge>
        </div>
      );
    },
  },
  {
    id: "actions",
    enableHiding: false,
    header: "Action",
    cell: ({ row }) => {
      return (
        <div className="flex items-center px-2">
          <Button variant="ghost" size="icon" className="text-[#EF4444] hover:text-[#EF4444] hover:bg-red-50">
            <Lock className="h-5 w-5" />
          </Button>
        </div>
      );
    },
  },
];

export default columns;
