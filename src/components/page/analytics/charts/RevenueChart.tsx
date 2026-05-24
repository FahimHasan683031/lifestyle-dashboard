/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface RevenueChartProps {
  data?: Array<{ month: string; revenue: number }>;
  year: number;
}

const SELECTABLE_YEARS = ["2024", "2025", "2026", "2027", "2028"];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#fcd978] text-[#6F4E37] font-bold text-base px-4 py-2 rounded-xl shadow-md border border-amber-200">
        ${payload[0].value.toLocaleString()}
      </div>
    );
  }
  return null;
};

const RevenueChart = ({ data = [], year }: RevenueChartProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleYearChange = (val: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("year", val);
    router.push(`/?${params.toString()}`);
  };

  return (
    <Card className="w-full bg-white shadow-[0_4px_30px_rgb(0,0,0,0.015)] border border-gray-50 rounded-3xl p-2 pt-6">
      <CardHeader className="flex flex-row items-center justify-between pb-8">
        <CardTitle className="text-[20px] font-bold text-[#6F4E37]">
          Revenue
        </CardTitle>
        <Select value={year.toString()} onValueChange={handleYearChange}>
          <SelectTrigger className="w-28 border border-gray-200 rounded-lg text-sm text-gray-500 bg-white h-9 font-semibold">
            <SelectValue placeholder="Year" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {SELECTABLE_YEARS.map((y) => (
                <SelectItem key={y} value={y} className="font-semibold text-gray-600">
                  {y}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#fcd978" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#fcd978" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="8 8"
                vertical={false}
                stroke="#f9f9f9"
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#999", fontSize: 13, fontWeight: 500 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#999", fontSize: 13, fontWeight: 500 }}
                tickFormatter={(value) => (value === 0 ? "0" : value >= 1000 ? `${(value / 1000).toFixed(0)}K` : value)}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#fcd978', strokeWidth: 1.5, strokeDasharray: '5 5' }} />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#fcd978"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorRevenue)"
                activeDot={{ r: 6, fill: "#fcd978", stroke: "#fff", strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default RevenueChart;
