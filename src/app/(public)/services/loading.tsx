import { LoadingSpinner } from "@/components/loading-spinner";

// Shown automatically while services/page.tsx is fetching data
export default function Loading() {
  return <LoadingSpinner text="Loading services..." />;
}
