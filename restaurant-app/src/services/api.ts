const BASE = 'http://localhost:5000/api';

export const api = {
  getCart: (userId: string) =>
    fetch(`${BASE}/cart/${userId}`).then(r => r.json()),

  saveCart: (userId: string, items: any[]) =>
    fetch(`${BASE}/cart/${userId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items })
    }),

  getFavorites: (userId: string) =>
    fetch(`${BASE}/user/favorites/${userId}`).then(r => r.json()),

  saveFavorites: (userId: string, favorites: string[]) =>
    fetch(`${BASE}/user/favorites/${userId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ favorites })
    }),

  getReservations: (userId: string) =>
    fetch(`${BASE}/reservations/${userId}`).then(r => r.json()),

  addReservation: (userId: string, data: any) =>
    fetch(`${BASE}/reservations/${userId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
};
