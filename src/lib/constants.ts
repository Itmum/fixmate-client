// Fixed lists used in forms and filters (one place → same names everywhere)

export const categories = [
  "Smartphone",
  "Laptop & PC",
  "AC",
  "Refrigerator",
  "TV",
  "Electrical",
];

export const serviceModes = ["Home Visit", "Shop Drop-off"];

// Badge colors for a service's approval status
export const statusColors: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  approved: "bg-emerald-100 text-emerald-700",
  rejected: "bg-red-100 text-red-600",
};
