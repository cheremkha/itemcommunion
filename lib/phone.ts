/**
 * Приводить український номер до вигляду +380XXXXXXXXX.
 * Повертає null, якщо номер некоректний.
 */
export function normalizePhone(input: string): string | null {
  // Дозволені лише цифри, пробіли, дужки, дефіси та "+" на початку
  if (!/^\+?[\d\s()-]+$/.test(input.trim())) return null;

  const digits = input.replace(/\D/g, '');
  const match = digits.match(/^(?:380|80|0)([1-9]\d{8})$/);
  return match ? `+380${match[1]}` : null;
}

export const PHONE_ERROR =
  'Вкажіть коректний номер телефону, наприклад +380 67 123 45 67.';
