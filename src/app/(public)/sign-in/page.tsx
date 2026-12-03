"use client"; // this page handles typing and clicking, so it runs in the browser

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { signIn } from "@/lib/auth-client";
import { GoogleButton } from "@/components/google-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Sign In page — shown at "/sign-in"
export default function SignInPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false); // true while waiting for the server

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));

    setLoading(true);
    const { error } = await signIn.email({ email, password });
    setLoading(false);

    // Wrong email or password → red toast
    if (error) {
      toast.error(error.message || "Sign in failed");
      return;
    }

    // Success → green toast, then go to the page you wanted before signing in.
    // The proxy adds it to the address, e.g. /sign-in?redirect=/dashboard/customer/bookings
    toast.success("Welcome back!");
    const redirect = new URLSearchParams(window.location.search).get("redirect");

    // Only accept dashboard addresses (so nobody can send you to another website)
    if (redirect && redirect.startsWith("/dashboard")) {
      router.push(redirect);
    } else {
      router.push("/dashboard"); // the proxy sends you to YOUR role's dashboard
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-14">
      <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border bg-card p-8">
        <div>
          <h1 className="text-3xl font-bold">Sign in</h1>
          <p className="mt-1 text-muted-foreground">Continue to your FixMate account.</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" required />
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </Button>

        {/* ---- or ---- line */}
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          or
          <span className="h-px flex-1 bg-border" />
        </div>

        <GoogleButton />

        <p className="text-center text-sm text-muted-foreground">
          New to FixMate?{" "}
          <Link href="/sign-up" className="font-medium text-primary">
            Create an account
          </Link>
        </p>
      </form>
    </main>
  );
}
