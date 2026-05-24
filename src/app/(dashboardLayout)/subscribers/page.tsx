import SubscribersTable from "@/components/page/subscribers/SubscribersTable";
import { myFetch } from "@/utils/myFetch";
import { config } from "@/config/env-config";
import { ISubscriber } from "@/types/subscriber";

interface DBUser {
  _id?: string;
  id?: string;
  fullName?: string;
  email?: string;
  image?: string;
  status?: string;
  createdAt?: string;
}

const SubscribersPage = async ({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) => {
  const { searchTerm, page, status } = await searchParams;

  // Build query parameters for the backend request
  const queryParams = new URLSearchParams();
  if (typeof searchTerm === "string") queryParams.append("searchTerm", searchTerm);
  if (typeof page === "string") queryParams.append("page", page);
  if (typeof status === "string") queryParams.append("status", status);
  queryParams.append("limit", "10");

  let subscribers: ISubscriber[] = [];
  let meta = { page: 1, totalPage: 1, total: 0 };

  try {
    const res = await myFetch(`/user/subscribed?${queryParams.toString()}`, {
      tags: ["subscribers"],
      cache: "no-store",
    });

    if (res.success && res.data?.users) {
      const dbUsers = res.data.users;
      const defaultAvatar = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='12' fill='%23F3EDE2'/%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z' fill='%236F4E37'/%3E%3C/svg%3E";

      subscribers = dbUsers.map((dbUser: DBUser) => {
        let avatarUrl = dbUser.image;
        if (!avatarUrl) {
          avatarUrl = defaultAvatar;
        } else if (!avatarUrl.startsWith("http://") && !avatarUrl.startsWith("https://")) {
          avatarUrl = `${config.serverURL}${avatarUrl}`;
        }

        const activeDate = dbUser.createdAt 
          ? new Date(dbUser.createdAt).toLocaleDateString("en-GB").replace(/\//g, ".") 
          : "01.02.2026";

        // Expire date defaults to 1 month after activation
        const expireDate = dbUser.createdAt 
          ? new Date(new Date(dbUser.createdAt).setMonth(new Date(dbUser.createdAt).getMonth() + 1)).toLocaleDateString("en-GB").replace(/\//g, ".") 
          : "02.02.2026";

        return {
          _id: dbUser._id || dbUser.id,
          name: dbUser.fullName || "",
          email: dbUser.email || "",
          avatar: avatarUrl,
          activeDate,
          expireDate,
          status: dbUser.status === "active" ? "Active" : "Expire",
        };
      });

      meta = res.data.meta || {
        page: res.pagination?.page || 1,
        totalPage: res.pagination?.totalPage || 1,
        total: res.pagination?.total || dbUsers.length,
      };
    }
  } catch (error) {
    console.error("Error fetching subscribers from API:", error);
  }

  const term = typeof searchTerm === "string" ? searchTerm : undefined;
  const stat = typeof status === "string" ? status : undefined;

  return (
    <>
      <SubscribersTable 
        subscribers={subscribers} 
        meta={meta}
        filters={{ searchTerm: term, status: stat }}
      />
    </>
  );
};

export default SubscribersPage;
