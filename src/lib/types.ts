// The shape of our data, in one place (matches the "services" collection)

export type Service = {
  _id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  basePrice: number;
  estimatedDuration: string;
  serviceMode: string;
  serviceArea: string;
  technicianName: string;
  technicianEmail: string;
  approvalStatus: string;
  isAvailable: boolean;
  createdAt: string;
};

// Matches the "bookings" collection (a customer's repair request)
export type Booking = {
  _id: string;
  serviceId: string;
  serviceTitle: string;
  serviceImage: string;
  category: string;
  basePrice: number;
  technicianName: string;
  technicianEmail: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  preferredDate: string;
  problemDescription: string;
  status: string; // requested | accepted | rejected | in-progress | completed | cancelled
  finalAmount: number;
  paymentStatus: string; // unpaid | paid
  createdAt: string;
};

// Matches Better Auth's "user" collection (our users)
export type User = {
  _id: string;
  name: string;
  email: string;
  image?: string;
  role: string; // customer | technician | admin
  phone?: string;
  area?: string;
  bio?: string;
  createdAt: string;
};
