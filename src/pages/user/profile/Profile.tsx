import React, { useState } from "react";
import { useNavigate } from "react-router";
import { useUserStore } from "@/stores/useUserStore";
import { Card, CardContent } from "@/components/ui/card";
import { useSignOut } from "@/hooks/useSignOut";
import { useProfileUpdate } from "@/hooks/useProfileUpdate";
import { toast } from "sonner";
import { ProfileHeader } from "./ProfileHeader";
import { ProfileEditForm } from "./ProfileEditForm";
import { ProfileView } from "./ProfileView";
import { ProfileFooter } from "./ProfileFooter";

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const user = useUserStore((s) => s.user);
  const { mutate: handleSignOut, isPending: isSigningOut } = useSignOut();
  const { mutate: updateProfile, isPending: isSaving } = useProfileUpdate();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleSave = () => {
    if (!name.trim() || !email.trim()) {
      toast.error("Name and email are required");
      return;
    }
    updateProfile(
      { name: name.trim(), email: email.trim() },
      {
        onSuccess: () => setIsEditing(false),
      },
    );
  };

  const handleCancel = () => {
    setName(user.name);
    setEmail(user.email);
    setIsEditing(false);
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <Card>
        <ProfileHeader
          name={isEditing ? name : user.name}
          email={user.email}
          isEditing={isEditing}
          onEditClick={() => setIsEditing(true)}
        />

        <CardContent>
          {isEditing ? (
            <ProfileEditForm
              name={name}
              email={email}
              onNameChange={setName}
              onEmailChange={setEmail}
            />
          ) : (
            <ProfileView name={user.name} email={user.email} />
          )}
        </CardContent>

        <ProfileFooter
          isEditing={isEditing}
          isSaving={isSaving}
          isSigningOut={isSigningOut}
          onSave={handleSave}
          onCancel={handleCancel}
          onSignOut={() => handleSignOut()}
        />
      </Card>
    </div>
  );
};

export default Profile;
