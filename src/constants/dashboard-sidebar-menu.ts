import {
  ChartNoAxesCombined,
  CreditCard,
  FileText,
  Handshake,
  Layers,
  Shield,
  User,
  UserCheck,
  UsersRound,
  Sparkles,
  Smile,
} from "lucide-react";

export const sidebarMenu = {
  navMain: [
    {
      title: "Overview",
      url: "/",
      icon: ChartNoAxesCombined,
      isActive: true,
    },
    {
      title: "User Management",
      url: "/users",
      icon: UsersRound,
    },
    {
      title: "Category Management",
      url: "/categories",
      icon: Layers,
    },
    {
      title: "Animation Management",
      url: "/animations",
      icon: Sparkles,
    },
    {
      title: "Character Management",
      url: "/characters",
      icon: Smile,
    },
    {
      title: "Subscription Management",
      url: "/subscriptions",
      icon: CreditCard,
    },
    {
      title: "Subscriber User",
      url: "/subscribers",
      icon: UserCheck,
    },
    {
      title: "Support Request",
      url: "/support",
      icon: Handshake,
    },
    {
      title: "Privacy Policy",
      url: "/privacy",
      icon: Shield,
    },
    {
      title: "Terms & Condition",
      url: "/terms",
      icon: FileText,
    },
    {
      title: "My Profile",
      url: "/profile",
      icon: User,
    },
  ],
  settings: [],
};

export const profileData = {
  name: "Fahim",
  email: "fahim@example.com",
  role: "Super Admin",
  avatar:
    "https://images.unsplash.com/photo-1633332755192-727a05c4013d?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D",
};
