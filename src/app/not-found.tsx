import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { NotFoundContent } from "@/components/not-found-content";

export const metadata = {
  title: "Page Not Found | FixMate",
};

// 404 page for any wrong address (e.g. /abcd).
// Docs: https://nextjs.org/docs/app/api-reference/file-conventions/not-found
// This one only has the root layout around it, so it adds the navbar + footer itself.
export default function NotFound() {
  return (
    <>
      <Navbar />
      <NotFoundContent />
      <Footer />
    </>
  );
}
