import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import { Restaurant, MenuItem } from '@/data/restaurants';

/* ================= API ================= */

const API_URL = 'http://localhost:5000/api';

/* ================= TYPES ================= */

export interface CartItem {
  menuItem: MenuItem;
  restaurant: Restaurant;
  quantity: number;
}

export interface Reservation {
  id: string;
  restaurant: Restaurant;
  date: string;
  time: string;
  guests: number;
  tables: number;
  children: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
  paymentMethod?: string;
  totalAmount?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
}

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  logout: () => void;

  favorites: string[];
  toggleFavorite: (restaurantId: string) => void;

  cart: CartItem[];
  addToCart: (item: MenuItem, restaurant: Restaurant) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;

  reservations: Reservation[];
  addReservation: (reservation: Omit<Reservation, 'id' | 'createdAt'>) => void;
}

/* ================= CONTEXT ================= */

const AppContext = createContext<AppContextType | undefined>(undefined);

/* ================= PROVIDER ================= */

export const AppProvider = ({ children }: { children: ReactNode }) => {
  /* ---------- USER ---------- */
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('smartdine_user');
    return saved ? JSON.parse(saved) : null;
  });

  /* ---------- FAVORITES ---------- */
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('smartdine_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  /* ---------- CART ---------- */
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('smartdine_cart');
    return saved ? JSON.parse(saved) : [];
  });

  /* ---------- RESERVATIONS ---------- */
  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem('smartdine_reservations');
    return saved ? JSON.parse(saved) : [];
  });

  /* ================= LOCAL STORAGE ================= */

  useEffect(() => {
    if (user) {
      localStorage.setItem('smartdine_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('smartdine_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('smartdine_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('smartdine_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(
      'smartdine_reservations',
      JSON.stringify(reservations)
    );
  }, [reservations]);

  /* ================= BACKEND SYNC ================= */

  // 🔥 FAVORITES → BACKEND
  useEffect(() => {
    if (!user) return;

    fetch(`${API_URL}/user/favorites/${user.id}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ favorites }),
    }).catch(err => console.error('Favorites sync failed', err));
  }, [favorites]);

  // 🔥 CART → BACKEND
  useEffect(() => {
    if (!user) return;

    fetch(`${API_URL}/cart/${user.id}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: cart }),
    }).catch(err => console.error('Cart sync failed', err));
  }, [cart]);

  /* ================= ACTIONS ================= */

  const logout = () => {
    localStorage.clear();
    setUser(null);
    setCart([]);
    setFavorites([]);
    setReservations([]);
  };

  /* ---------- FAVORITES ---------- */
  const toggleFavorite = (restaurantId: string) => {
    setFavorites(prev =>
      prev.includes(restaurantId)
        ? prev.filter(id => id !== restaurantId)
        : [...prev, restaurantId]
    );
  };

  /* ---------- CART ---------- */
  const addToCart = (item: MenuItem, restaurant: Restaurant) => {
    setCart(prev => {
      const existing = prev.find(c => c.menuItem.id === item.id);
      if (existing) {
        return prev.map(c =>
          c.menuItem.id === item.id
            ? { ...c, quantity: c.quantity + 1 }
            : c
        );
      }
      return [...prev, { menuItem: item, restaurant, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(c => c.menuItem.id !== itemId));
  };

  const updateCartQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) removeFromCart(itemId);
    else {
      setCart(prev =>
        prev.map(c =>
          c.menuItem.id === itemId ? { ...c, quantity } : c
        )
      );
    }
  };

  const clearCart = () => setCart([]);

  /* ---------- RESERVATIONS ---------- */
  const addReservation = async (
    reservation: Omit<Reservation, 'id' | 'createdAt'>
  ) => {
    if (!user) return;

    const newReservation: Reservation = {
      ...reservation,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };

    setReservations(prev => [newReservation, ...prev]);

    // 🔥 SAVE TO BACKEND
    fetch(`${API_URL}/reservations/${user.id}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newReservation),
    }).catch(err => console.error('Reservation save failed', err));
  };

  /* ================= PROVIDER ================= */

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        logout,

        favorites,
        toggleFavorite,

        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,

        reservations,
        addReservation,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

/* ================= HOOK ================= */

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
