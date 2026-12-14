/**
 * Giriş / kayıt / profil uçları
 * POST /api/auth/register, POST /api/auth/login, GET /api/users/me
 */
import { ApiError, apiRequest, clearToken, getToken, isApiConfigured, setToken } from './client';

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

/**
 * Stand / sunum için ortak demo hesabı. Bilgiler repoda tutulmaz; derleme sırasında
 * EXPO_PUBLIC_DEMO_EMAIL / EXPO_PUBLIC_DEMO_PASSWORD ortam değişkenlerinden okunur
 * (yerelde .env, EAS'ta proje ortam değişkenleri). Tanımlı değilse demo butonu gizlenir.
 * Uygulamanın içine gömüldüğü için herkes bu hesaba girebilir: gerçek/kişisel bilgi koymayın.
 */
const DEMO_EMAIL = (process.env.EXPO_PUBLIC_DEMO_EMAIL ?? '').trim();
const DEMO_PASSWORD = process.env.EXPO_PUBLIC_DEMO_PASSWORD ?? '';
const DEMO_FULL_NAME = 'Deniz Demo';

/** Demo hesabı derlemeye eklenmiş mi? */
export const isDemoAccountConfigured = DEMO_EMAIL.length > 0 && DEMO_PASSWORD.length > 0;

const DEMO_PROFILE = {
  fullName: DEMO_FULL_NAME,
  title: 'Mobil Geliştirici · Demo Hesabı',
  bio: 'Merhaba! Bu TeamLink demo hesabı. Hackathon ve okul projeleri için takım arkadaşı arıyorum.',
  skills: ['React Native', 'TypeScript', 'UI/UX Tasarım', 'Proje Yönetimi'],
};

/**
 * Tek dokunuşla demo hesabıyla giriş. Hesap sunucuda henüz yoksa (ilk kullanım)
 * önce oluşturur ve örnek profil bilgilerini doldurur.
 */
export async function loginAsDemo(): Promise<void> {
  if (!isDemoAccountConfigured) throw new Error('Demo hesabı bu derlemede tanımlı değil.');
  const email = DEMO_EMAIL;
  const password = DEMO_PASSWORD;
  const fullName = DEMO_FULL_NAME;
  try {
    await login(email, password);
    return;
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401) throw error;
  }
  await register(fullName, email, password);
  try {
    await apiRequest('/api/users/me', { method: 'PUT', body: DEMO_PROFILE });
  } catch {
    // Profil doldurulamasa da giriş yapılmış durumda; demo yine çalışır
  }
}
