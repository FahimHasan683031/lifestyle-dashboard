"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadialBarChart, RadialBar, ResponsiveContainer, PolarAngleAxis } from "recharts";
import { ChevronDown } from "lucide-react";

const data = [
  {
    name: "User Growth",
    value: 20, // 20%
    fill: "#fcd978",
  },
];

const UserGrowthChart = () => {
  return (
    <Card className="w-full bg-white shadow-sm border-0 rounded-2xl p-2 pt-4 h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-[16px] font-medium text-gray-500">
          Total User Growth
        </CardTitle>
        <div className="flex items-center gap-2 border border-gray-200 px-3 py-1 rounded-md text-sm text-gray-500 cursor-pointer">
          2025 <ChevronDown className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex items-center justify-center relative min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart
            cx="50%"
            cy="50%"
            innerRadius="60%"
            outerRadius="100%"
            barSize={40}
            data={data}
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
              background={{ fill: "#F9F9F9" }}
              dataKey="value"
              cornerRadius={20}
              fill="#fcd978"
            />
          </RadialBarChart>
        </ResponsiveContainer>
        {/* Center text */}
        <div className="absolute inset-0 flex items-center justify-center flex-col pt-[20px]">
          <span className="text-[24px] font-bold text-[#333333]">20%</span>
        </div>
      </CardContent>
    </Card>
  );
};

export default UserGrowthChart;
