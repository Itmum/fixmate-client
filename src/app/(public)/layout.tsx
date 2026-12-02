import { Navbar } from "@/components/navbar";

// Layout for all public pages (Home, Services, About, Sign In/Up...).
// Dashboard pages will get their own layout later, without this navbar.
export default function PublicLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
