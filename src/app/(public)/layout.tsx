import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";

// Layout for all public pages (Home, Services, About, Sign In/Up...).
// Dashboard pages will get their own layout later, without this navbar and footer.
// "flex-1" on the page wrapper pushes the footer to the bottom, even on short pages.
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="flex-1">{children}</div>
      <Footer />
    </>
  );
}
