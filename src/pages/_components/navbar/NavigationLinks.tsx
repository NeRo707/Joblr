// components/Navbar/NavigationLinks.tsx
import { Link } from "react-router";

type NavigationItem = {
  title: string;
  href: string;
};

const NAVIGATION_ITEMS: NavigationItem[] = [
  { title: "Home", href: "/home" },
  { title: "Jobs", href: "/jobs" },
  { title: "About Us", href: "/about" },
  { title: "Contacts", href: "/contacts" },
] as const;

export const NavigationLinks = () => (
  <>
    {NAVIGATION_ITEMS.map((item) => (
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

export const NAVIGATION_ITEMS_DATA = NAVIGATION_ITEMS;
