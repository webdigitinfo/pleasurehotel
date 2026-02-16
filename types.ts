
export enum RoomCategory {
  SILVER = 'Silver Room',
  SHORTLET = 'Shortlet',
  PREMIUM = 'Premium Room'
}

export interface Room {
  id: string;
  name: string;
  category: RoomCategory;
  price: number; // For silver/premium it's per night, for shortlet it's per hour
  isPerHour: boolean;
  description: string;
  amenities: string[];
  image: string;
  totalRooms: number;
}

export interface Booking {
  id: string;
  roomId: string;
  guestName: string;
  email: string;
  phone: string;
  checkIn: string; // ISO string
  checkOut: string; // ISO string
  totalPrice: number;
  status: 'confirmed' | 'cancelled' | 'pending';
  createdAt: string;
  referenceId: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  category: 'rooms' | 'events' | 'bars' | 'exterior' | 'interior';
  title: string;
}

export interface SiteStats {
  totalBookings: number;
  revenue: number;
  activeRooms: number;
}
