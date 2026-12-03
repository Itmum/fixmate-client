import { LoadingSpinner } from "@/components/loading-spinner";

// Shown while a dashboard page checks who is logged in and loads its data.
// (Next.js needs this because the page reads the cookies of each request.)
export default function DashboardLoading() {
  return <LoadingSpinner />;
}
