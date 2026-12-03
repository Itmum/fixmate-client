import { NotFoundContent } from "@/components/not-found-content";

// 404 inside public pages — when a page calls notFound(),
// e.g. /services/<id that doesn't exist>.
// The (public) layout already shows the navbar + footer, so only the message here.
export default function PublicNotFound() {
  return <NotFoundContent />;
}
