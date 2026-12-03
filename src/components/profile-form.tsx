"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ImageUpload } from "@/components/image-upload";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { authClient } from "@/lib/auth-client";

type ProfileFormProps = {
  user: {
    name: string;
    image?: string | null;
    phone?: string | null;
    area?: string | null;
    bio?: string | null;
  };
};

// Update Profile form (on /dashboard/profile)
// Docs: https://www.better-auth.com/docs/concepts/users-accounts#update-user
// Better Auth saves the changes in the "user" collection.
// (The role can't be changed here — see databaseHooks in lib/auth.ts)
export function ProfileForm({ user }: ProfileFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);

    setLoading(true);
    const { error } = await authClient.updateUser({
      name: String(form.get("name")),
      image: String(form.get("image")),
      phone: String(form.get("phone")),
      area: String(form.get("area")),
      bio: String(form.get("bio")),
    });
    setLoading(false);

    if (error) {
      toast.error(error.message || "Could not update your profile");
      return;
    }

    toast.success("Profile updated");
    router.refresh(); // reload the page data, so the card above shows the new details
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-5 rounded-xl border bg-card p-6">
      <h2 className="text-xl font-bold">Update Profile</h2>

      {/* 1 column on phones, 2 columns from tablets */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" defaultValue={user.name} required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" type="tel" defaultValue={user.phone ?? ""} placeholder="01XXXXXXXXX" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="area">Area</Label>
          <Input id="area" name="area" defaultValue={user.area ?? ""} placeholder="e.g. Dhanmondi, Dhaka" />
        </div>

      </div>

      {/* Pick a photo → uploaded to ImgBB → its link is saved as "image" */}
      <div className="space-y-2">
        <Label>Profile photo</Label>
        <ImageUpload name="image" defaultValue={user.image} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="bio">Bio</Label>
        <Textarea id="bio" name="bio" defaultValue={user.bio ?? ""} placeholder="A few words about you" />
      </div>

      <Button type="submit" size="lg" disabled={loading}>
        {loading ? "Saving..." : "Save Changes"}
      </Button>
    </form>
  );
}
