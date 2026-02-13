// components/Navbar/AuthSection.tsx
import { CatIcon } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";

interface AuthSectionProps {
  isLoggedIn: boolean;
  onLogout: () => void;
  isPending: boolean;
}

export const AuthSection = ({
  isLoggedIn,
  onLogout,
  isPending,
}: AuthSectionProps) => {
  if (!isLoggedIn) {
    return (
      <>
        <Link
          to="/login"
          className="hover:text-primary flex items-center gap-1"
        >
          <CatIcon className="h-4 w-4" />
          Log in
        </Link>
        <Link
          to="/register"
          className="hover:text-primary flex items-center gap-1"
        >
          <CatIcon className="h-4 w-4" />
          Sign up
        </Link>
      </>
    );
  }

  return (
    <>
      <Link
        to="/profile"
        className="hover:text-primary flex items-center gap-1"
      >
        <CatIcon className="h-4 w-4" />
        Profile
      </Link>
      <Button
        onClick={onLogout}
        className="flex items-center gap-1"
        disabled={isPending}
      >
        <CatIcon className="h-4 w-4" />
        Log out
      </Button>
    </>
  );
};
