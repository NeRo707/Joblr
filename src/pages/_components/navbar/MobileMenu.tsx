// components/Navbar/MobileMenu.tsx
import { MenuIcon } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { NAVIGATION_ITEMS_DATA } from "@components/navbar/NavigationLinks";

interface MobileMenuProps {
  isLoggedIn: boolean;
  onLogout: () => void;
}

export const MobileMenu = ({ isLoggedIn, onLogout }: MobileMenuProps) => (
  <DropdownMenu>
    <DropdownMenuTrigger className="md:hidden" asChild>
      <Button variant="outline" size="icon">
        <MenuIcon />
        <span className="sr-only">Menu</span>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent className="w-56" align="end">
      <DropdownMenuGroup>
        {NAVIGATION_ITEMS_DATA.map((item) => (
          <DropdownMenuItem key={item.href} asChild>
            <Link to={item.href}>{item.title}</Link>
          </DropdownMenuItem>
        ))}
        {isLoggedIn ? (
          <>
            <DropdownMenuItem asChild>
              <Link to="/profile">Profile</Link>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onLogout}>Log out</DropdownMenuItem>
          </>
        ) : (
          <DropdownMenuItem asChild>
            <Link to="/login">Log in</Link>
          </DropdownMenuItem>
        )}
      </DropdownMenuGroup>
    </DropdownMenuContent>
  </DropdownMenu>
);
