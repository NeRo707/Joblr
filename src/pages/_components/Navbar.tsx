import { CatIcon, MenuIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "react-router";
import { useUserStore } from "@/stores/useUserStore";
import { useSignOut } from "@/hooks/useSignOut";

type NavigationItem = {
  title: string;
  href: string;
}[];

const navigationData: NavigationItem = [
  { title: "Home", href: "#" },
  { title: "Jobs", href: "#" },
  { title: "About Us", href: "#" },
  { title: "Contacts", href: "#" },
];

const Navbar = () => {
  const isLoggedIn = useUserStore((state) => !!state.user);

  const { mutate: handleLogout, isPending } = useSignOut();

  return (
    <header className="bg-background sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-7 sm:px-6">
        <div className="text-muted-foreground flex flex-1 items-center gap-8 font-medium md:justify-center lg:gap-16">
          <Link to="/home" className="hover:text-primary max-md:hidden">
            Home
          </Link>
          <Link to="/jobs" className="hover:text-primary max-md:hidden">
            Jobs
          </Link>
          <Link to="/about-us" className="hover:text-primary max-md:hidden">
            About Us
          </Link>
          <Link to="/contacts" className="hover:text-primary max-md:hidden">
            Contacts
          </Link>
        </div>

        <div className="flex items-center gap-6">
          {isLoggedIn ? (
            <>
              <Link to="/profile" className="hover:text-primary flex gap-1">
                <CatIcon />
                Profile
              </Link>
              <Button
                onClick={() => handleLogout()}
                className="flex gap-1 cursor-pointer"
                disabled={isPending}
              >
                <CatIcon />
                Log out
              </Button>
            </>
          ) : (
            <Link to="/login" className="hover:text-primary flex gap-1">
              <CatIcon />
              Log in
            </Link>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger className="md:hidden" asChild>
              <Button variant="outline" size="icon">
                <MenuIcon />
                <span className="sr-only">Menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end">
              <DropdownMenuGroup>
                {navigationData.map((item, index) => (
                  <DropdownMenuItem key={index}>
                    <a href={item.href}>{item.title}</a>
                  </DropdownMenuItem>
                ))}
                {isLoggedIn && (
                  <>
                    <DropdownMenuItem>
                      <Link to="/profile">Profile</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleLogout()}>
                      Log out
                    </DropdownMenuItem>
                  </>
                )}
                {!isLoggedIn && (
                  <DropdownMenuItem>
                    <Link to="/login">Log in</Link>
                  </DropdownMenuItem>
                )}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
