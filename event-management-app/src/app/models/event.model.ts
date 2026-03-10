export interface Event {
  id: number;
  title: string;
  description: string;
  category: string;
  date: Date;
  location: string;
  price: number;
  imageUrl: string;
  images: string[];
  availableTickets: number;
  isFeatured?: boolean;
}

export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Booking {
  id: number;
  eventId: number;
  eventTitle: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  ticketCount: number;
  totalPrice: number;
  bookingDate: Date;
}
