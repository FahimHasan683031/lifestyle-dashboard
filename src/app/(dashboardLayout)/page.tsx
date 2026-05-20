import StatCard from "@/components/page/analytics/cards/StatCard";
import RevenueChart from "@/components/page/analytics/charts/RevenueChart";
import SubscriberGrowthChart from "@/components/page/analytics/charts/SubscriberGrowthChart";
import UserGrowthChart from "@/components/page/analytics/charts/UserGrowthChart";
import { DollarSign, Layers, Users } from "lucide-react";

const AnalyticsPage = () => {
  return (
    <div className="flex flex-col gap-6 w-full h-full animate-fadeIn pb-10">
      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total User"
          value="5000"
          icon={<Users className="h-6 w-6" />}
          iconColorClass="text-[#B3B3B3]"
        />
        <StatCard
          title="Total Revenue"
          value="3000"
          icon={<DollarSign className="h-6 w-6" />}
          iconColorClass="text-[#4ADE80]" // green
        />
        <StatCard
          title="Total Category"
          value="4000"
          icon={<Layers className="h-6 w-6" />}
          iconColorClass="text-[#B3B3B3]"
        />
      </div>

      {/* Revenue Line Chart */}
      <div className="w-full">
        <RevenueChart />
      </div>

      {/* Bottom Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SubscriberGrowthChart />
        </div>
        <div className="lg:col-span-1">
          <UserGrowthChart />
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
