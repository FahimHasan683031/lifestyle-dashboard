import UsersTable from "@/components/page/users/UsersTable";
import { demoUsersData } from "@/demoData/users";
import { myFetch } from "@/utils/myFetch";

const UsersPage = async ({ searchParams }) => {
  const { role, searchTerm, page, status } = await searchParams;

  // Build query parameters for the backend request
  const queryParams = new URLSearchParams();
  // Fetch users with the specified role, defaulting to user to avoid listing admins
  queryParams.append("role", role || "user");
  if (searchTerm) queryParams.append("searchTerm", searchTerm);
  if (page) queryParams.append("page", page);
  if (status) queryParams.append("status", status);
  queryParams.append("limit", "10");

  let users = demoUsersData;
  let meta = { page: 1, totalPage: 1, total: demoUsersData.length };

  try {
    const res = await myFetch(`/user?${queryParams.toString()}`, {
      tags: ["users"],
      cache: "no-store",
    });

    if (res.success && res.data?.users) {
      users = res.data.users;
      meta = res.data.meta || {
        page: res.pagination?.page || 1,
        totalPage: res.pagination?.totalPage || 1,
        total: res.pagination?.total || res.data.users.length,
      };
    }
  } catch (error) {
    console.error("Error fetching users from API:", error);
  }

  return (
    <>
      <UsersTable
        users={users as never[]}
        meta={meta}
        filters={{ role, searchTerm, status }}
      />
    </>
  );
};

export default UsersPage;
