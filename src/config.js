const raw =
  import.meta.env.VITE_API_URL || 'https://coins-store-backend.vercel.app/api';

const clean = raw.replace(/\/+$/, '');

export const API_URL = clean.endsWith('/api') ? clean : `${clean}/api`;