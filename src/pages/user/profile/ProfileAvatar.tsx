interface ProfileAvatarProps {
  name: string;
  size?: "sm" | "md" | "lg";
}

export const ProfileAvatar = ({ name, size = "md" }: ProfileAvatarProps) => {
  const sizes = {
    sm: "h-10 w-10 text-sm",
    md: "h-16 w-16 text-xl",
    lg: "h-24 w-24 text-3xl",
  };

  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      className={`${sizes[size]} rounded-full bg-primary/10 flex items-center justify-center font-semibold`}
    >
      {initials}
    </div>
  );
};
