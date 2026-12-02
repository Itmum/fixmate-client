"use client"; // this page handles typing and clicking, so it runs in the browser

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Sign Up page — shown at "/sign-up"
export default function SignUpPage() {
  const router = useRouter();
  const [error, setError] = useState(""); // error message shown under the form
  const [loading, setLoading] = useState(false); // true while waiting for the server

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page

    // Read all inputs by their "name"
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name"));
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    const role = String(form.get("role")); // "customer" or "technician"

    setError("");
    setLoading(true);

    // Ask Better Auth to create the account (the server double-checks the role)
    const { error } = await signUp.email({ name, email, password, role });

    setLoading(false);

    if (error) {
      setError(error.message || "Sign up failed");
      return;
    }

    // Success → go home (role-based dashboards come later)
    router.push("/");
  }

  return (
    <main className="mx-auto max-w-md px-4 py-14">
      <form onSubmit={handleSubmit} className="space-y-5 rounded-xl border bg-card p-8">
        <div>
          <h1 className="text-3xl font-bold">Create your account</h1>
          <p className="mt-1 text-muted-foreground">It takes less than a minute.</p>
        </div>

        {/* Role: customer or technician (admin is never offered) */}
        <fieldset className="space-y-2">
          <legend className="text-sm font-medium">I want to</legend>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border p-3 has-checked:border-primary has-checked:bg-accent">
              <input type="radio" name="role" value="customer" defaultChecked className="accent-primary" />
              Get things fixed
            </label>
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border p-3 has-checked:border-primary has-checked:bg-accent">
              <input type="radio" name="role" value="technician" className="accent-primary" />
              Offer repairs
            </label>
          </div>
        </fieldset>

        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" required />
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? "Creating account..." : "Sign Up"}
        </Button>

        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/sign-in" className="font-medium text-primary">
            Sign in
          </Link>
        </p>
      </form>
    </main>
  );
}
