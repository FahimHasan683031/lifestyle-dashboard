import React from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  iconColorClass?: string;
  className?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  iconColorClass = "text-gray-500",
  className,
}) => {
  return (
    <div
      className={cn(
        "relative bg-white rounded-2xl shadow-sm border border-gray-50 overflow-hidden flex flex-col items-center justify-center p-8 z-0",
        className
      )}
    >
      <div className="flex items-center gap-2 mb-4 z-10">
        <span className={iconColorClass}>{icon}</span>
        <h3 className="text-[16px] font-medium text-gray-500">{title}</h3>
      </div>
      <div className="z-10">
        <p className="text-[32px] font-bold text-[#333333]">{value}</p>
      </div>
      
      {/* Curved bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-[#FDF8F0] -z-10 rounded-t-[100%] scale-110 translate-y-2"></div>
    </div>
  );
};

export default StatCard;
