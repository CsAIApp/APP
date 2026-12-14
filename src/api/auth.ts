/**
 * Giriş / kayıt / profil uçları
 * POST /api/auth/register, POST /api/auth/login, GET /api/users/me
 */
import { ApiError, apiRequest, clearToken, getSecureItem, getToken, isApiConfigured, setSecureItem, setToken } from './client';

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
 * "Demoyu dene"
 *
 * Uygulamaya hiçbir ortak şifre gömülmez. Her cihaz ilk dokunuşta kendine ait bir
 * misafir demo hesabı açar: rastgele e-posta + güçlü rastgele şifre, yalnızca o cihazın
 * güvenli deposunda (SecureStore / web'de localStorage) saklanır. Sonraki dokunuşlarda
 * aynı hesapla girilir.
 */
const DEMO_FULL_NAME = 'Deniz Demo';
const GUEST_KEY = 'teamlink_demo_guest_v1';

/** Gerçek sunucuyla çalışırken demo her zaman kullanılabilir (misafir hesabı). */
export const isDemoAccountConfigured = true;

const DEMO_PROFILE = {
  fullName: DEMO_FULL_NAME,
  title: 'Mobil Geliştirici · Demo Hesabı',
  bio: 'Merhaba! Bu TeamLink demo hesabı. Hackathon ve okul projeleri için takım arkadaşı arıyorum.',
  skills: ['React Native', 'TypeScript', 'UI/UX Tasarım', 'Proje Yönetimi'],
  lookingFor: 'project',
};

function randomString(length: number, alphabet: string): string {
  const out: string[] = [];
  const bytes = new Uint8Array(length);
  const c = (globalThis as any).crypto;
  if (c?.getRandomValues) c.getRandomValues(bytes);
  else for (let i = 0; i < length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
  for (let i = 0; i < length; i += 1) out.push(alphabet[bytes[i] % alphabet.length]);
  return out.join('');
}

/** Identity kurallarını (büyük/küçük harf, rakam, sembol, uzunluk) her zaman karşılayan şifre. */
export function generateStrongPassword(): string {
  const core = randomString(20, 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789');
  return `${core}Aa9!`;
}

type GuestCredentials = { email: string; password: string };

async function loadGuest(): Promise<GuestCredentials | null> {
  const raw = await getSecureItem(GUEST_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return parsed?.email && parsed?.password ? parsed : null;
  } catch {
    return null;
  }
}

async function createGuest(): Promise<void> {
  const guest: GuestCredentials = {
    email: `demo-${randomString(12, 'abcdefghijklmnopqrstuvwxyz0123456789')}@demo.teamlink.app`,
    password: generateStrongPassword(),
  };
  await register(DEMO_FULL_NAME, guest.email, guest.password);
  await setSecureItem(GUEST_KEY, JSON.stringify(guest));
  try {
    await apiRequest('/api/users/me', { method: 'PUT', body: DEMO_PROFILE });
  } catch {
    // Profil doldurulamasa da giriş yapılmış durumda; demo yine çalışır
  }
}

/** Tek dokunuşla demo: bu cihazın misafir hesabıyla girer, yoksa oluşturur. */
export async function loginAsDemo(): Promise<void> {
  const guest = await loadGuest();
  if (guest) {
    try {
      await login(guest.email, guest.password);
      return;
    } catch (error) {
      // Hesap sunucudan silinmişse yenisini aç; ağ hatası vb. ise kullanıcıya göster
      if (!(error instanceof ApiError) || error.status !== 401) throw error;
    }
  }
  await createGuest();
}
