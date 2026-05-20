"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { ChevronDown } from "lucide-react";

const data = [
  { month: "Jan", subscribers: 40, max: 100 },
  { month: "Feb", subscribers: 60, max: 100 },
  { month: "Mar", subscribers: 80, max: 100 },
  { month: "Apr", subscribers: 45, max: 100 },
  { month: "May", subscribers: 78, max: 100 },
  { month: "Jun", subscribers: 50, max: 100 },
  { month: "Jul", subscribers: 90, max: 100 },
  { month: "Aug", subscribers: 55, max: 100 },
  { month: "Sep", subscribers: 90, max: 100 },
  { month: "Oct", subscribers: 55, max: 100 },
  { month: "Nov", subscribers: 80, max: 100 },
  { month: "Dec", subscribers: 45, max: 100 },
];

const SubscriberGrowthChart = () => {
  return (
    <Card className="w-full bg-white shadow-sm border-0 rounded-2xl p-2 pt-4 h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-6">
        <CardTitle className="text-[16px] font-medium text-gray-500">
          Subscriber Growth
        </CardTitle>
        <div className="flex items-center gap-2 border border-gray-200 px-3 py-1 rounded-md text-sm text-gray-500 cursor-pointer">
          2025 <ChevronDown className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent className="h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 0, right: 0, left: -25, bottom: 0 }} barSize={20}>
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#888", fontSize: 12 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#888", fontSize: 12 }}
              ticks={[10, 20, 30, 40, 50, 60, 70, 80, 90, 100]}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip
              cursor={{ fill: "transparent" }}
              contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
            />
            <Bar
              dataKey="max"
              fill="#F9F9F9"
              radius={[10, 10, 10, 10]}
            />
            <Bar
              dataKey="subscribers"
              fill="#fcd978"
              radius={[10, 10, 10, 10]}
              style={{ transform: "translateY(0)" }}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default SubscriberGrowthChart;
