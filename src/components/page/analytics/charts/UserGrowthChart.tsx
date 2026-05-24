"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from "recharts";

interface UserGrowthChartProps {
  percentage?: number;
}

const UserGrowthChart = ({ percentage = 0 }: UserGrowthChartProps) => {
  const chartData = [
    {
      name: "User Growth",
      value: Math.min(100, Math.max(0, percentage)), // Clamp between 0 and 100
      fill: "#fcd978",
    },
  ];

  return (
    <Card className="w-full bg-white shadow-[0_4px_30px_rgb(0,0,0,0.015)] border border-gray-50 rounded-3xl p-2 pt-4 h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-[16px] font-bold text-[#6F4E37]">
          Total User Growth
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex items-center justify-center relative min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="65%"
            outerRadius="105%"
            barSize={24}
            data={chartData}
            startAngle={90}
            endAngle={-270}
          >
            <PolarAngleAxis
              type="number"
              domain={[0, 100]}
              angleAxisId={0}
              tick={false}
            />
            {/* Background circle */}
            <RadialBar
              background={{ fill: "#FDFDFD" }}
              dataKey="value"
              cornerRadius={12}
              fill="#fcd978"
            />
          </RadialBarChart>
        </ResponsiveContainer>
        {/* Center text */}
        <div className="absolute inset-0 flex items-center justify-center flex-col pt-[20px]">
          <span className="text-[28px] font-bold text-[#6F4E37] tracking-tight">
            {percentage >= 0 ? `+${percentage.toFixed(1)}%` : `${percentage.toFixed(1)}%`}
          </span>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Growth rate</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default UserGrowthChart;
