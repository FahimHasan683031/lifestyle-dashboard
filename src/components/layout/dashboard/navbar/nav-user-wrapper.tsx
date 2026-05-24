import { profileData } from "@/demoData/profile";
import { NavUser } from "./nav-user";
import { myFetch } from "@/utils/myFetch";
import { config } from "@/config/env-config";

const NavUserWrapper = async () => {
  //! fetch user profile data from server
  const res = await myFetch("/user/profile", {
    tags: ["user-profile"],
    cache: "no-store",
  });

  let activeUser = {
    firstname: profileData.firstname,
    lastname: profileData.lastname,
    email: profileData.email,
    role: profileData.role,
    image: profileData.image,
  };

  if (res.success && res.data) {
    const dbUser = res.data;
    const nameParts = (dbUser.fullName || "").trim().split(/\s+/);
    const firstname = nameParts[0] || "";
    const lastname = nameParts.slice(1).join(" ") || "";

    const defaultAvatar = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='12' fill='%23F3EDE2'/%3E%3Cpath d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z' fill='%236F4E37'/%3E%3C/svg%3E";

    let imageUrl = dbUser.image;
    if (!imageUrl) {
      imageUrl = defaultAvatar;
    } else if (!imageUrl.startsWith("http://") && !imageUrl.startsWith("https://")) {
      imageUrl = `${config.serverURL}${imageUrl}`;
    }

    activeUser = {
      firstname,
      lastname,
      email: dbUser.email || "",
      role: dbUser.role || "Admin",
      image: imageUrl,
    };
  }

  return <NavUser user={activeUser} />;
};

export default NavUserWrapper;
