import SupportTable from "@/components/page/support/SupportTable";
import { Card } from "@/components/ui/card";
import { myFetch } from "@/utils/myFetch";

interface SearchParams {
  status?: string;
  searchTerm?: string;
  page?: string;
  limit?: string;
}

const SupportPage = async ({ searchParams }: { searchParams: Promise<SearchParams> }) => {
  const { status, searchTerm, page = "1", limit = "10" } = await searchParams;

  // Build query arguments for the main dynamic fetch
  const queryParams = new URLSearchParams();
  queryParams.set("page", page as string);
  queryParams.set("limit", limit as string);
  if (status && status !== "All") {
    queryParams.set("status", status.toLowerCase() as string);
  }
  if (searchTerm) {
    queryParams.set("searchTerm", searchTerm as string);
  }

  // Fetch tickets list from database
  const res = await myFetch(`/support/all?${queryParams.toString()}`, { cache: "no-store" });
  const tickets = res?.data?.tickets || [];
  const meta = res?.data?.meta || { page: 1, limit: 10, total: 0, totalPage: 1 };

  return (
    <section className="flex flex-col gap-4 h-full animate-fadeIn pb-10">
      <Card className="p-6 md:p-8 flex-1 bg-white rounded-3xl border border-gray-100/50 shadow-[0_4px_30px_rgb(0,0,0,0.015)]">
        <SupportTable
          tickets={tickets as never[]}
          meta={meta}
          filters={{ status, searchTerm }}
        />
      </Card>
    </section>
  );
};

export default SupportPage;
