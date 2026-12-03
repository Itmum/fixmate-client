import { Mail, MapPin, Phone } from "lucide-react";
import { ProfileForm } from "@/components/profile-form";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { requireUser } from "@/lib/session";

// Checks the login on every visit (see dashboard/layout.tsx)
export const instant = false;

export const metadata = {
  title: "My Profile | FixMate",
};

// Profile page — shown at "/dashboard/profile" (every role can open it)
export default async function ProfilePage() {
  const user = await requireUser(); // no role given = any logged-in user

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My Profile</h1>
        <p className="mt-1 text-muted-foreground">Your details as other FixMate users see them.</p>
      </div>

      {/* Profile card */}
      <div className="max-w-2xl rounded-xl border bg-card p-6">
        {/* Phones: photo above the name. Tablets and up: side by side */}
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <Avatar className="size-20">
            <AvatarImage src={user.image ?? undefined} alt={user.name} />
            <AvatarFallback className="text-2xl">{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-2xl font-bold">{user.name}</h2>
            <Badge className="mt-1 capitalize">{user.role}</Badge>
          </div>
        </div>

        <div className="mt-6 space-y-3 text-sm">
          <p className="flex items-center gap-2">
            <Mail className="size-4 text-primary" /> {user.email}
          </p>
          <p className="flex items-center gap-2">
            <Phone className="size-4 text-primary" /> {user.phone || "No phone number yet"}
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="size-4 text-primary" /> {user.area || "No area yet"}
          </p>
        </div>

        <div className="mt-6 border-t pt-4">
          <p className="text-sm font-medium">About</p>
          <p className="mt-1 text-sm text-muted-foreground">{user.bio || "No bio yet."}</p>
        </div>
      </div>

      {/* The form starts filled with the current details */}
      <ProfileForm user={user} />
    </div>
  );
}
