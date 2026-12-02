/**
 * Giriş / kayıt / profil uçları
 * POST /api/auth/register, POST /api/auth/login, GET /api/users/me
 */
import { apiRequest, clearToken, getToken, isApiConfigured, setToken } from './client';

export type MyProfile = {
  id: string;
  email: string;
  userName: string;
  fullName: string;
  title?: string | null;
  bio?: string | null;
  skills: string[];
};

type LoginResponse = { token: string; expiration: string };

export async function login(email: string, password: string): Promise<void> {
  const res = await apiRequest<LoginResponse>('/api/auth/login', {
    method: 'POST',
    body: { email, password },
    auth: false,
  });
  if (!res?.token) throw new Error('Sunucu giriş anahtarı döndürmedi.');
  await setToken(res.token);
}

/** Kayıt olur ve ardından otomatik giriş yapar (backend kayıtta token döndürmüyor). */
export async function register(fullName: string, email: string, password: string): Promise<void> {
  await apiRequest('/api/auth/register', {
    method: 'POST',
    body: { fullName, email, password },
    auth: false,
  });
  await login(email, password);
}

export function getMyProfile(): Promise<MyProfile> {
  return apiRequest<MyProfile>('/api/users/me');
}

export async function logout(): Promise<void> {
  await clearToken();
}

/** Kayıtlı bir oturum var mı? (Demo modunda her zaman false.) */
export async function hasSession(): Promise<boolean> {
  if (!isApiConfigured) return false;
  return (await getToken()) != null;
}
