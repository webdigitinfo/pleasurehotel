
import { RoomCategory, Room, GalleryItem } from './types';

export const INITIAL_ROOMS: Room[] = [
  {
    id: '1',
    name: 'Silver Standard',
    category: RoomCategory.SILVER,
    price: 10000,
    isPerHour: false,
    description: 'Perfect for a cozy stay with essential luxury, featuring high-definition Cable TV.',
    amenities: ['Comfy bed', 'Fully tiled', 'Fan', 'AC', 'Toilet', 'Cable TV'],
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80',
    totalRooms: 4
  },
  {
    id: '2',
    name: 'Quick Stay Shortlet',
    category: RoomCategory.SHORTLET,
    price: 2000,
    isPerHour: true,
    description: 'Ideal for short transits or brief rests, now equipped with Cable TV for your entertainment.',
    amenities: ['Comfy bed', 'Fan', 'Toilet', 'Tiled room', 'Cable TV'],
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80',
    totalRooms: 6
  },
  {
    id: '3',
    name: 'Premium Suite',
    category: RoomCategory.PREMIUM,
    price: 30000,
    isPerHour: false,
    description: 'Our most luxurious offering with panoramic views and premium Cable TV subscription.',
    amenities: ['WiFi', 'Comfy bed', 'Fully tiled', 'Fan', 'AC', 'Toilet', 'Cable TV', 'Mini Bar', 'City View'],
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80',
    totalRooms: 2
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  { id: 'g1', category: 'rooms', title: 'Premium Suite Interior', url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80' },
  { id: 'g2', category: 'bars', title: 'Global Bar Lounge', url: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80' },
  { id: 'g3', category: 'events', title: '250 Capacity Hall', url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80' },
  { id: 'g4', category: 'exterior', title: 'Hotel Entrance', url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80' },
  { id: 'g5', category: 'interior', title: 'Private Bar Area', url: 'https://images.unsplash.com/photo-1560624052-449f5ddf0c31?auto=format&fit=crop&w=800&q=80' },
  { id: 'g6', category: 'rooms', title: 'Silver Room Setup', url: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80' },
  { id: 'g7', category: 'interior', title: 'Snooker Games Lounge', url: 'https://images.unsplash.com/photo-1609132718484-cc90df3417f8?auto=format&fit=crop&w=800&q=80' }
];

export const CONTACT_INFO = {
  address: 'Arigbajo to Ejio Road, Arigbajo, Ewekoro Local Government, Ogun State',
  phone: '+234 800 PLEASURE',
  email: 'info@pleasurehotel.com',
  whatsapp: '2348000000000',
  hours: 'Open 24/7'
};
