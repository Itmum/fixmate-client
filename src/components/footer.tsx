import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { FacebookIcon, InstagramIcon, LinkedinIcon, XIcon } from "@/components/social-icons";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "How It Works" },
];

// Category links open the Services page already filtered (filtering comes in a later step)
const categories = ["Smartphone", "Laptop & PC", "AC", "Washing Machine"];

const socialLinks = [
  { href: "https://x.com", label: "X", Icon: XIcon },
  { href: "https://facebook.com", label: "Facebook", Icon: FacebookIcon },
  { href: "https://linkedin.com", label: "LinkedIn", Icon: LinkedinIcon },
  { href: "https://instagram.com", label: "Instagram", Icon: InstagramIcon },
];

// Footer for the public pages (dark navy, like the Figma design)
export function Footer() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Logo, tagline, social links */}
        <div className="space-y-4">
          <Logo />
          <p className="text-sm text-gray-300">
            Verified technicians for every device at home. Track every step, pay only after the
            fix.
          </p>
          <div className="flex gap-3">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-9 items-center justify-center rounded-full border border-sidebar-border hover:bg-sidebar-accent"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-primary">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Popular categories */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase">Popular Categories</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            {categories.map((category) => (
              <li key={category}>
                <Link
                  href={`/services?category=${encodeURIComponent(category)}`}
                  className="hover:text-primary"
                >
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase">Contact</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-primary" /> support@fixmate.app
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-primary" /> +880 1700-000000
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-primary" /> Dhanmondi, Dhaka
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-sidebar-border">
        <p className="mx-auto max-w-7xl px-4 py-5 text-sm text-gray-400">
          © 2026 FixMate. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
