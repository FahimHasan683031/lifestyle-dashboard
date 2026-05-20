/* eslint-disable @typescript-eslint/no-explicit-any */
import { flexRender } from "@tanstack/react-table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

const DashboardTable = ({ table, columns, headerClassName }: any) => {
  return (
    <div className="rounded-lg max-w-[calc(100vw-20px)] md:max-w-[calc(100vw-100px)] lg:w-full">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup: any) => (
            <TableRow key={headerGroup.id} className="border-b-0 hover:bg-transparent">
              {headerGroup.headers.map((header: any, index: number) => {
                return (
                  <TableHead
                    key={header.id}
                    className={`${headerClassName || "bg-[#F1F1F1] text-[#5C5C5C]"} py-4 ${index === 0 ? "rounded-tl-2xl" : ""} ${index === headerGroup.headers.length - 1 ? "rounded-tr-2xl" : ""}`}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table?.getRowModel().rows?.length ? (
            table?.getRowModel().rows?.map((row: any) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
                className="border-b border-gray-50"
              >
                {row.getVisibleCells().map((cell: any) => (
                  <TableCell key={cell.id} className="text-zinc-500 p-0 h-16">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns?.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default DashboardTable;
