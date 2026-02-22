import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import useCurrentUserQuery from "@/hooks/query/users/useCurrentUserQuery";
import { Card, CardContent } from "@/components/ui/card";
import { useSignOutMutation } from "@/hooks/mutation/useSignOutMutation";
import useUpdateUserMutation from "@/hooks/mutation/useUpdateUserMutation";
import { toast } from "sonner";
import { ProfileHeader } from "./ProfileHeader";
import { ProfileEditForm } from "./ProfileEditForm";
import { ProfileView } from "./ProfileView";
import { ProfileFooter } from "./ProfileFooter";
import { useAuthStore } from "@/stores/useAuthStore";

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");

  // keep server copy in sync via react-query
  const { data: currentUser } = useCurrentUserQuery();
  useEffect(() => {
    if (currentUser) {
      useAuthStore.setState({ user: currentUser });
    }
  }, [currentUser]);
  const { mutate: handleSignOut, isPending: isSigningOut } =
    useSignOutMutation();
  const updateUser = useUpdateUserMutation(Number(user?.id ?? 0), () =>
    setIsEditing(false),
  );
  const isSaving = updateUser.isPending;

  if (!user) {
    navigate("/login");
    return null;
  }

  const handleSave = () => {
    if (!name.trim() || !email.trim()) {
      toast.error("Name and email are required");
      return;
    }
    updateUser.mutate({ name: name.trim(), email: email.trim() });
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
            <ProfileView name={user.name} email={user.email} role={user.role} />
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
