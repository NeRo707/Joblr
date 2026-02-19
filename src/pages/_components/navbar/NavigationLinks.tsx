// components/Navbar/NavigationLinks.tsx
import { Roles } from "@/lib/schemas";
import { useAuthStore } from "@/stores/useAuthStore";
import { Link } from "react-router";

type NavigationItem = {
  title: string;
  href: string;
};

const BASE_ITEMS: NavigationItem[] = [
  { title: "Home", href: "/home" },
  { title: "Jobs", href: "/jobs" },
  { title: "About Us", href: "/about" },
];

export const NavigationLinks = () => {
  const user = useAuthStore((s) => s.user);

  const items: NavigationItem[] = [
    ...BASE_ITEMS,
    ...(user?.role === Roles.enum.CANDIDATE
      ? [{ title: "Applications", href: "/dashboard/candidate" }]
      : []),
    ...(user?.role === Roles.enum.EMPLOYER
      ? [{ title: "Dashboard", href: "/dashboard/employer" }]
      : []),
    ...(user?.role === Roles.enum.ADMIN
      ? [{ title: "Admin", href: "/admin/users" }]
      : []),
  ];

  return (
    <>
      {items.map((item) => (
        <Link
          key={item.href}
          to={item.href}
          className="hover:text-primary text-muted-foreground font-medium"
        >
          {item.title}
        </Link>
      ))}
    </>
  );
};

export const NAVIGATION_ITEMS_DATA = BASE_ITEMS;
