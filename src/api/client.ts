/**
 * TeamLink API istemcisi
 *
 * Backend: https://github.com/CsAIApp/backend (ASP.NET Core, JWT).
 * Sunucu adresi EXPO_PUBLIC_API_URL ortam değişkeninden okunur (.env.example'a bakın).
 * Adres boşsa uygulama eskisi gibi demo verisiyle çalışır.
 */
import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'teamlink_auth_token';
const REQUEST_TIMEOUT_MS = 15000;

export const API_URL = (process.env.EXPO_PUBLIC_API_URL ?? '').trim().replace(/\/+$/, '');

/** Backend adresi tanımlı mı? Değilse uygulama demo modunda çalışır. */
export const isApiConfigured = API_URL.length > 0;

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function getToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(TOKEN_KEY);
  } catch {
    return null;
  }
}

export async function setToken(token: string): Promise<void> {
  await SecureStore.setItemAsync(TOKEN_KEY, token);
}

export async function clearToken(): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  } catch {
    // zaten yok
  }
}

/** Backend'in döndüğü hata gövdesinden okunabilir bir mesaj çıkarır. */
function extractMessage(body: unknown, fallback: string): string {
  if (typeof body === 'string' && body.trim()) return body;
  if (body && typeof body === 'object') {
    const b = body as Record<string, any>;
    if (typeof b.message === 'string') return b.message;
    if (typeof b.title === 'string') return b.title;
  }
  return fallback;
}

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: unknown;
  auth?: boolean;
};

export async function apiRequest<T = unknown>(
  path: string,
  { method = 'GET', body, auth = true }: RequestOptions = {},
): Promise<T> {
  if (!isApiConfigured) {
    throw new ApiError('Sunucu adresi ayarlanmamış (EXPO_PUBLIC_API_URL).', 0);
  }

  const headers: Record<string, string> = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (auth) {
    const token = await getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
  } catch {
    throw new ApiError('Sunucuya ulaşılamadı. İnternet bağlantını kontrol et.', 0);
  } finally {
    clearTimeout(timer);
  }

  const text = await response.text();
  let data: unknown = text;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    // düz metin yanıt
  }

  if (!response.ok) {
    if (response.status === 401 && auth) await clearToken();
    throw new ApiError(extractMessage(data, `İstek başarısız (${response.status}).`), response.status);
  }

  return data as T;
}
