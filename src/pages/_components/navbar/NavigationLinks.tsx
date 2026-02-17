// components/Navbar/NavigationLinks.tsx
import { Link } from "react-router";
import { useUserStore } from "@/stores/useUserStore";

type NavigationItem = {
  title: string;
  href: string;
};

const BASE_ITEMS: NavigationItem[] = [
  { title: "Home", href: "/home" },
  { title: "Jobs", href: "/jobs" },
  { title: "About Us", href: "/about" },
  { title: "Contacts", href: "/contacts" },
];

export const NavigationLinks = () => {
  const user = useUserStore((s) => s.user);
  const items = [...BASE_ITEMS];
  if (user?.role === "ADMIN") {
    items.push({ title: "Admin", href: "/admin/dashboard" });
  }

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
