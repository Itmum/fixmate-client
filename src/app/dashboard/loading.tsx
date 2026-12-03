// Shown while a dashboard page checks who is logged in.
// (Next.js needs this because the page reads the cookies of each request.)
export default function DashboardLoading() {
  return (
    <div className="space-y-4">
      <div className="h-9 w-64 animate-pulse rounded-lg bg-muted" />
      <div className="h-32 animate-pulse rounded-xl bg-muted" />
    </div>
  );
}
