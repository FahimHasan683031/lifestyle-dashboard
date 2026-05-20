import { Badge } from "@/components/ui/badge";
import { ISubscriber } from "@/types/subscriber";
import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";

const columns: ColumnDef<ISubscriber>[] = [
  {
    accessorKey: "_id",
    header: "Id",
    cell: ({ row }) => {
      // Pad single-digit index with leading zeros
      const idStr = (row.index + 1).toString().padStart(2, "0");
      return <p className="px-2 font-medium text-[#737373]">{idStr}</p>;
    },
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => {
      const item = row.original as ISubscriber;
      // Default to mockup name
      const name = item.name || "Md Shakir Ahmed";
      const avatarUrl = item.avatar || "https://i.pravatar.cc/150?u=a042581f4e29026704d";
      return (
        <div className="flex items-center gap-3 px-2">
          <div className="h-8 w-8 rounded-full overflow-hidden relative bg-gray-200 shrink-0">
            <Image
              src={avatarUrl}
              alt="avatar"
              fill
              sizes="32px"
              className="object-cover"
            />
          </div>
          <span className="font-medium text-[#737373]">{name}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => {
      const item = row.original as ISubscriber;
      return <p className="px-2 text-[#737373]">{item.email || "Shakir.Uxui@Gmail.Com"}</p>;
    },
  },
  {
    accessorKey: "activeDate",
    header: "Active Date",
    cell: ({ row }) => {
      const item = row.original as ISubscriber;
      return <p className="px-2 text-[#737373]">{item.activeDate || "01.02.2026"}</p>;
    },
  },
  {
    accessorKey: "expireDate",
    header: "Expire Date",
    cell: ({ row }) => {
      const item = row.original as ISubscriber;
      return <p className="px-2 text-[#737373]">{item.expireDate || "02.02.2026"}</p>;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const item = row.original as ISubscriber;
      const status = item.status || "Active";
      const isActive = status === "Active";
      return (
        <div className="px-2">
          <Badge
            className={`shadow-none rounded-md px-4 py-1 font-medium text-white hover:opacity-90 ${
              isActive ? "bg-[#00B074] hover:bg-[#00B074]" : "bg-[#EF4444] hover:bg-[#EF4444]"
            }`}
          >
            {status}
          </Badge>
        </div>
      );
    },
  },
];

export default columns;
