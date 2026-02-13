// components/Profile/ProfileHeader.tsx
import { Button } from "@/components/ui/button";
import { CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ProfileAvatar } from "./ProfileAvatar";

interface ProfileHeaderProps {
  name: string;
  email: string;
  isEditing: boolean;
  onEditClick: () => void;
}

export const ProfileHeader = ({
  name,
  email,
  isEditing,
  onEditClick,
}: ProfileHeaderProps) => {
  return (
    <CardHeader>
      <div className="flex items-center gap-4">
        <ProfileAvatar name={name} size="md" />
        <div className="flex-1">
          <CardTitle>{name}</CardTitle>
          <CardDescription>{email}</CardDescription>
        </div>
        {!isEditing && (
          <Button variant="outline" onClick={onEditClick}>
            Edit
          </Button>
        )}
      </div>
    </CardHeader>
  );
};
