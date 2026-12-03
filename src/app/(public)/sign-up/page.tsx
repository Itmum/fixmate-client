"use client"; // this page handles typing and clicking, so it runs in the browser

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { signUp } from "@/lib/auth-client";
import { GoogleButton } from "@/components/google-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Checks the password rules from the assignment.
// Returns an error message, or "" when the password is OK.
function checkPassword(password: string) {
  if (password.length < 6) return "Password must be at least 6 characters";
  if (!/[A-Z]/.test(password)) return "Add at least one uppercase letter (A-Z)";
  if (!/[a-z]/.test(password)) return "Add at least one lowercase letter (a-z)";
  return "";
}

// Sign Up page — shown at "/sign-up"
export default function SignUpPage() {
  const router = useRouter();
  const [passwordError, setPasswordError] = useState(""); // shown under the password field
  const [loading, setLoading] = useState(false); // true while waiting for the server

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page

    // Read all inputs by their "name"
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name"));
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    const role = String(form.get("role")); // "customer" or "technician"

    // Check the password first — if it's not valid, show the error and stop here
    const passwordProblem = checkPassword(password);
    setPasswordError(passwordProblem);
    if (passwordProblem) return;

    setLoading(true);

    // Ask Better Auth to create the account (the server double-checks the role)
    const { error } = await signUp.email({ name, email, password, role });

    setLoading(false);

    // Failed (e.g. email already used) → red toast
    if (error) {
      toast.error(error.message || "Sign up failed");
      return;
    }

    // Success → green toast, then go to the dashboard
    // (the proxy sends you to YOUR role's dashboard, e.g. /dashboard/customer)
    toast.success("Account created! Welcome to FixMate");
    router.push("/dashboard");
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
          <Input
            id="password"
            name="password"
            type="password"
            required
            aria-invalid={passwordError ? true : undefined}
          />
          {passwordError ? (
            <p className="text-sm text-destructive">{passwordError}</p>
          ) : (
            <p className="text-sm text-muted-foreground">
              At least 6 characters, with an uppercase and a lowercase letter.
            </p>
          )}
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading ? "Creating account..." : "Sign Up"}
        </Button>

        {/* ---- or ---- line */}
        <div className="flex items-center gap-3 text-sm text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          or
          <span className="h-px flex-1 bg-border" />
        </div>

        {/* Google accounts are always created as customers */}
        <GoogleButton />
        <p className="-mt-2 text-center text-xs text-muted-foreground">
          Google sign-up creates a customer account. Technicians, please use the form above.
        </p>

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
