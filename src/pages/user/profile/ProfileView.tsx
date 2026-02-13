// components/Profile/ProfileView.tsx
interface ProfileViewProps {
  name: string;
  email: string;
}

export const ProfileView = ({ name, email }: ProfileViewProps) => {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-muted-foreground">Full name</p>
        <p className="font-medium">{name}</p>
      </div>
      <div>
        <p className="text-sm text-muted-foreground">Email address</p>
        <p className="font-medium">{email}</p>
      </div>
      <div>
        <p className="text-sm text-muted-foreground">Account type</p>
        <p className="font-medium">Member</p>
      </div>
    </div>
  );
};
