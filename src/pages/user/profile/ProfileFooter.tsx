// components/Profile/ProfileFooter.tsx
import { Button } from "@/components/ui/button";
import { CardFooter } from "@/components/ui/card";

interface ProfileFooterProps {
  isEditing: boolean;
  isSaving: boolean;
  isSigningOut: boolean;
  onSave: () => void;
  onCancel: () => void;
  onSignOut: () => void;
}

export const ProfileFooter = ({
  isEditing,
  isSaving,
  isSigningOut,
  onSave,
  onCancel,
  onSignOut,
}: ProfileFooterProps) => {
  return (
    <CardFooter className="flex justify-between">
      {isEditing ? (
        <div className="flex gap-2 ml-auto">
          <Button variant="outline" onClick={onCancel} disabled={isSaving}>
            Cancel
          </Button>
          <Button onClick={onSave} disabled={isSaving}>
            {isSaving ? "Saving..." : "Save changes"}
          </Button>
        </div>
      ) : (
        <Button
          variant="destructive"
          onClick={onSignOut}
          disabled={isSigningOut}
          className="ml-auto"
        >
          {isSigningOut ? "Signing out..." : "Sign out"}
        </Button>
      )}
    </CardFooter>
  );
};
