// Fixed lists used in forms and filters (one place → same names everywhere)

export const categories = [
  "Smartphone",
  "Laptop & PC",
  "AC",
  "Refrigerator",
  "TV",
  "Washing Machine",
  "Electrical",
];

export const serviceModes = ["Home Visit", "Shop Drop-off"];

// Badge colors for a service's approval status
export const statusColors: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  approved: "bg-emerald-100 text-emerald-700",
  rejected: "bg-red-100 text-red-600",
};

// Badge colors for a booking's job status (same colors on every dashboard)
export const bookingStatusColors: Record<string, string> = {
  requested: "bg-blue-100 text-blue-700",
  accepted: "bg-indigo-100 text-indigo-700",
  "in-progress": "bg-amber-100 text-amber-700",
  completed: "bg-emerald-100 text-emerald-700",
  rejected: "bg-red-100 text-red-600",
  cancelled: "bg-gray-100 text-gray-600",
};

// Badge colors for a booking's payment status
export const paymentStatusColors: Record<string, string> = {
  unpaid: "bg-orange-100 text-orange-700",
  paid: "bg-emerald-100 text-emerald-700",
};
