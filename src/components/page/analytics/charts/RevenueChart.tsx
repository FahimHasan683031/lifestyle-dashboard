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
import { ChevronDown } from "lucide-react";

const data = [
  { month: "Jan", revenue: 4500 },
  { month: "Feb", revenue: 5000 },
  { month: "Mar", revenue: 3000 },
  { month: "Apr", revenue: 4000 },
  { month: "May", revenue: 6200 },
  { month: "Jun", revenue: 5000 },
  { month: "Jul", revenue: 5100 },
  { month: "Aug", revenue: 3800 },
  { month: "Sep", revenue: 5500 },
  { month: "Oct", revenue: 7000 },
  { month: "Nov", revenue: 5200 },
  { month: "Dec", revenue: 7500 },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#fcd978] text-white font-bold text-lg px-4 py-2 rounded-md shadow-md">
        ${payload[0].value}
      </div>
    );
  }
  return null;
};

const RevenueChart = () => {
  return (
    <Card className="w-full bg-white shadow-sm border-0 rounded-2xl p-2 pt-6">
      <CardHeader className="flex flex-row items-center justify-between pb-8">
        <CardTitle className="text-[24px] font-bold text-[#333333]">
          Revenue
        </CardTitle>
        <div className="flex items-center gap-2 border border-gray-200 px-3 py-1 rounded-md text-sm text-gray-500 cursor-pointer">
          2026 <ChevronDown className="h-4 w-4" />
        </div>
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
                stroke="#eee"
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#888", fontSize: 14 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#888", fontSize: 14 }}
                tickFormatter={(value) => (value === 0 ? "0" : `${value / 1000}K`)}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#fcd978', strokeWidth: 2, strokeDasharray: '5 5' }} />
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
