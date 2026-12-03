import { Loader2 } from "lucide-react";

// A spinning circle + text. Used by the loading.tsx files.
// animate-spin = Tailwind class that keeps rotating the icon.
export function LoadingSpinner({ text = "Loading..." }: { text?: string }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 py-24 text-muted-foreground">
      <Loader2 className="size-10 animate-spin text-primary" />
      <p className="text-sm">{text}</p>
    </div>
  );
}
