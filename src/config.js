const raw =
  import.meta.env.VITE_API_URL || 'https://coins-store-backend.vercel.app/api';

export const API_URL = raw.replace(/\/+$/, '');