/* eslint-disable @typescript-eslint/no-explicit-any */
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

interface SubscriberGrowthChartProps {
  data?: Array<{ month: string; count: number }>;
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const actualCount = payload[0]?.payload?.count ?? 0;
    return (
      <div className="bg-[#fcd978] text-[#6F4E37] font-bold text-sm px-3.5 py-2 rounded-xl shadow-md border border-amber-200">
        New Subscribers: {actualCount.toLocaleString()}
      </div>
    );
  }
  return null;
};

const SubscriberGrowthChart = ({ data = [] }: SubscriberGrowthChartProps) => {
  // Normalize count to percentage ratios for Shadcn-style stacked aesthetic grid
  const maxCount = Math.max(...data.map(d => d.count), 1);
  const chartData = data.map(d => ({
    month: d.month,
    subscribers: Math.round((d.count / maxCount) * 100),
    max: 100,
    count: d.count
  }));

  return (
    <Card className="w-full bg-white shadow-[0_4px_30px_rgb(0,0,0,0.015)] border border-gray-50 rounded-3xl p-2 pt-4 h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-6">
        <CardTitle className="text-[16px] font-bold text-[#6F4E37]">
          Subscriber Growth
        </CardTitle>
      </CardHeader>
      <CardContent className="h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }} barSize={16}>
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#999", fontSize: 12, fontWeight: 500 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#999", fontSize: 12, fontWeight: 500 }}
              ticks={[10, 20, 30, 40, 50, 60, 70, 80, 90, 100]}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip
              cursor={{ fill: "transparent" }}
              content={<CustomTooltip />}
            />
            <Bar
              dataKey="max"
              fill="#FDFDFD"
              radius={[10, 10, 10, 10]}
              className="hidden" // we don't need a static max bar background if we show simple overlay, or we can use background fill
            />
            <Bar
              dataKey="subscribers"
              fill="#fcd978"
              radius={[10, 10, 0, 0]}
              background={{ fill: '#F9F9F9', radius: 10 }}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default SubscriberGrowthChart;
