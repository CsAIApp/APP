/**
 * Client-side form validation utilities for TeamLink auth and profile forms.
 * Never logs or exposes sensitive fields (such as passwords).
 */

export interface FieldValidationResult {
  valid: boolean;
  error?: string;
  sanitizedValue: string;
}

export function validateFullName(value: string): FieldValidationResult {
  const sanitized = value.trim().replace(/\s+/g, ' ');
  if (!sanitized) {
    return { valid: false, error: 'Ad ve soyad alanı zorunludur.', sanitizedValue: sanitized };
  }
  if (sanitized.length < 2) {
    return { valid: false, error: 'Ad ve soyad en az 2 karakter olmalıdır.', sanitizedValue: sanitized };
  }
  if (sanitized.length > 80) {
    return { valid: false, error: 'Ad ve soyad en fazla 80 karakter olabilir.', sanitizedValue: sanitized };
  }
  return { valid: true, sanitizedValue: sanitized };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(value: string): FieldValidationResult {
  const sanitized = value.trim().toLowerCase();
  if (!sanitized) {
    return { valid: false, error: 'E-posta adresi zorunludur.', sanitizedValue: sanitized };
  }
  if (!EMAIL_REGEX.test(sanitized)) {
    return { valid: false, error: 'Geçerli bir e-posta adresi girin.', sanitizedValue: sanitized };
  }
  return { valid: true, sanitizedValue: sanitized };
}

export function validateUniversityDepartment(value: string): FieldValidationResult {
  const sanitized = value.trim().replace(/\s+/g, ' ');
  if (!sanitized) {
    return { valid: false, error: 'Üniversite ve bölüm bilgisi zorunludur.', sanitizedValue: sanitized };
  }
  if (sanitized.length < 3) {
    return { valid: false, error: 'Lütfen geçerli bir üniversite veya bölüm girin.', sanitizedValue: sanitized };
  }
  if (sanitized.length > 120) {
    return { valid: false, error: 'En fazla 120 karakter girebilirsiniz.', sanitizedValue: sanitized };
  }
  return { valid: true, sanitizedValue: sanitized };
}

export function validatePassword(value: string): FieldValidationResult {
  if (!value || value.length === 0) {
    return { valid: false, error: 'Şifre alanı zorunludur.', sanitizedValue: '' };
  }
  if (value.length < 8) {
    return { valid: false, error: 'Şifre en az 8 karakter olmalıdır.', sanitizedValue: '' };
  }
  return { valid: true, sanitizedValue: '' };
}

/**
 * Kayıtta yeni şifre kontrolü. Backend (ASP.NET Identity varsayılanları) büyük harf,
 * küçük harf, rakam ve sembol istiyor. Identity harfleri yalnızca İngilizce A-Z / a-z olarak
 * sayar (Ş, ğ gibi harfler sembol sayılır, büyük/küçük harf yerine geçmez); aynı kuralı burada uygulayarak kullanıcıya
 * sunucunun belirsiz "şifre yeterince güçlü değil" hatası yerine net bir mesaj gösteriyoruz.
 */
export function validateNewPassword(value: string): FieldValidationResult {
  const base = validatePassword(value);
  if (!base.valid) return base;
  const missing: string[] = [];
  if (!/[A-Z]/.test(value)) missing.push('bir büyük harf (A-Z)');
  if (!/[a-z]/.test(value)) missing.push('bir küçük harf (a-z)');
  if (!/[0-9]/.test(value)) missing.push('bir rakam');
  if (!/[^A-Za-z0-9]/.test(value)) missing.push('bir sembol (ör. ! . -)');
  if (missing.length > 0) {
    return { valid: false, error: `Şifre en az ${missing.join(', ')} içermeli.`, sanitizedValue: '' };
  }
  return { valid: true, sanitizedValue: '' };
}

export function validateTermsAccepted(accepted: boolean): { valid: boolean; error?: string } {
  if (!accepted) {
    return {
      valid: false,
      error: 'Devam etmek için koşulları onaylaman gerekiyor',
    };
  }
  return { valid: true };
}
