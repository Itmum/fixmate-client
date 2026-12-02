export { cn } from "cn"

// "Nadia Ahmed" → "NA" (shown in the avatar when the user has no photo)
export function getInitials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}
