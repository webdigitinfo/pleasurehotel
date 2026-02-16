
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Room, Booking, RoomCategory } from './types';
import { INITIAL_ROOMS } from './constants';

interface AppContextType {
  rooms: Room[];
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'referenceId'>) => Booking;
  cancelBooking: (id: string) => void;
  updateRoom: (room: Room) => void;
  deleteRoom: (id: string) => void;
  addRoom: (room: Omit<Room, 'id'>) => void;
  getAvailableRoomsCount: (roomId: string) => number;
  isAdmin: boolean;
  login: (pass: string) => boolean;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [rooms, setRooms] = useState<Room[]>(() => {
    const saved = localStorage.getItem('ph_rooms');
    return saved ? JSON.parse(saved) : INITIAL_ROOMS;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('ph_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('ph_admin') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('ph_rooms', JSON.stringify(rooms));
  }, [rooms]);

  useEffect(() => {
    localStorage.setItem('ph_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const addBooking = (data: Omit<Booking, 'id' | 'createdAt' | 'referenceId'>) => {
    const refId = 'PH-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    const newBooking: Booking = {
      ...data,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      referenceId: refId,
      status: 'confirmed'
    };
    setBookings(prev => [...prev, newBooking]);
    return newBooking;
  };

  const cancelBooking = (id: string) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'cancelled' } : b));
  };

  const addRoom = (roomData: Omit<Room, 'id'>) => {
    setRooms(prev => [...prev, { ...roomData, id: Date.now().toString() }]);
  };

  const updateRoom = (updatedRoom: Room) => {
    setRooms(prev => prev.map(r => r.id === updatedRoom.id ? updatedRoom : r));
  };

  const deleteRoom = (id: string) => {
    setRooms(prev => prev.filter(r => r.id !== id));
  };

  const getAvailableRoomsCount = useCallback((roomId: string) => {
    const room = rooms.find(r => r.id === roomId);
    if (!room) return 0;
    
    // For this simple logic, we count confirmed bookings.
    // In a production app, we'd check specific overlapping dates.
    const activeBookingsCount = bookings.filter(b => b.roomId === roomId && b.status === 'confirmed').length;
    return Math.max(0, room.totalRooms - activeBookingsCount);
  }, [rooms, bookings]);

  const login = (pass: string) => {
    if (pass === 'admin123') {
      setIsAdmin(true);
      localStorage.setItem('ph_admin', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    localStorage.setItem('ph_admin', 'false');
  };

  return (
    <AppContext.Provider value={{ 
      rooms, bookings, addBooking, cancelBooking, 
      updateRoom, deleteRoom, addRoom, getAvailableRoomsCount, isAdmin, login, logout 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
