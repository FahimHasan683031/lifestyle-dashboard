import StatCard from "@/components/page/analytics/cards/StatCard";
import RevenueChart from "@/components/page/analytics/charts/RevenueChart";
import SubscriberGrowthChart from "@/components/page/analytics/charts/SubscriberGrowthChart";
import UserGrowthChart from "@/components/page/analytics/charts/UserGrowthChart";
import { DollarSign, Layers, Users } from "lucide-react";
import { myFetch } from "@/utils/myFetch";

interface SearchParams {
  year?: string;
}

const AnalyticsPage = async ({ searchParams }: { searchParams: Promise<SearchParams> }) => {
  const { year } = await searchParams;
  const currentYear = new Date().getFullYear();
  const selectedYear = year ? parseInt(year) : currentYear;

  // Fetch dynamic overview statistics from the backend database
  const res = await myFetch(`/overview?year=${selectedYear}`, { cache: "no-store" });
  
  const overviewData = res?.data || {
    cards: { totalUser: 0, totalRevenue: 0, totalCategory: 0 },
    charts: {
      revenueChart: [],
      subscriberGrowth: [],
      userGrowth: { percentage: 0 }
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full h-full animate-fadeIn pb-10">
      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Total User"
          value={overviewData.cards.totalUser.toLocaleString()}
          icon={<Users className="h-6 w-6" />}
          iconColorClass="text-[#B3B3B3]"
        />
        <StatCard
          title="Total Revenue"
          value={`$${overviewData.cards.totalRevenue.toLocaleString()}`}
          icon={<DollarSign className="h-6 w-6" />}
          iconColorClass="text-[#4ADE80]" // green
        />
        <StatCard
          title="Total Category"
          value={overviewData.cards.totalCategory.toLocaleString()}
          icon={<Layers className="h-6 w-6" />}
          iconColorClass="text-[#B3B3B3]"
        />
      </div>

      {/* Revenue Line Chart */}
      <div className="w-full">
        <RevenueChart data={overviewData.charts.revenueChart} year={selectedYear} />
      </div>

      {/* Bottom Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SubscriberGrowthChart data={overviewData.charts.subscriberGrowth} />
        </div>
        <div className="lg:col-span-1">
          <UserGrowthChart percentage={overviewData.charts.userGrowth?.percentage || 0} />
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
