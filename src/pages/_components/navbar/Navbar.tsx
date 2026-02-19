// components/Navbar/Navbar.tsx
import { useAuthStore } from "@/stores/useAuthStore";
import { useSignOutMutation } from "@/hooks/mutation/useSignOutMutation";
import { NavigationLinks } from "@components/navbar/NavigationLinks";
import { AuthSection } from "@components/navbar/AuthSection";
import { MobileMenu } from "@components/navbar/MobileMenu";

const Navbar = () => {
  const isLoggedIn = useAuthStore((state) => !!state.user);
  const { mutate: handleLogout, isPending } = useSignOutMutation();

  return (
    <header className="bg-background sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-7 sm:px-6">
        <nav className="flex flex-1 items-center gap-8 max-md:hidden md:justify-center lg:gap-16">
          <NavigationLinks />
        </nav>

        <div className="flex items-center gap-6">
          <AuthSection
            isLoggedIn={isLoggedIn}
            onLogout={handleLogout}
            isPending={isPending}
          />
          <MobileMenu isLoggedIn={isLoggedIn} onLogout={handleLogout} />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
