import { LoadingSpinner } from "@/components/loading-spinner";

// Shown instantly while any public page loads (Home, About, a service's details...).
// Docs: https://nextjs.org/docs/app/api-reference/file-conventions/loading
export default function Loading() {
  return <LoadingSpinner />;
}
