// src/utils/passwordStrength.js
//
// فقط «هشدار» می‌دهد و هیچ‌وقت جلوی ثبت‌نام را نمی‌گیرد.
// اگر رمز مشکلی نداشته باشد، null برمی‌گرداند.

const COMMON_PASSWORDS = new Set([
  '123456',
  '1234567',
  '12345678',
  '123456789',
  '1234567890',
  '12345',
  '1234',
  '111111',
  '000000',
  '123123',
  '654321',
  '666666',
  '121212',
  '112233',
  '123321',
  '11111111',
  '1q2w3e',
  '1q2w3e4r',
  '1qaz2wsx',
  'password',
  'password1',
  'pass1234',
  'qwerty',
  'qwerty123',
  'qwertyuiop',
  'abc123',
  'abcd1234',
  'abcdef',
  'iloveyou',
  'admin',
  'admin123',
  'welcome',
  'letmein',
]);

const DIGIT_MAP = {};

for (let i = 0; i < 10; i += 1) {
  DIGIT_MAP[String.fromCharCode(0x06f0 + i)] = String(i); // ۰۱۲۳۴۵۶۷۸۹
  DIGIT_MAP[String.fromCharCode(0x0660 + i)] = String(i); // ٠١٢٣٤٥٦٧٨٩
}

// ارقام فارسی/عربی → انگلیسی
const normalizeDigits = (text) => text.replace(/[۰-۹٠-٩]/g, (d) => DIGIT_MAP[d]);

// همه یک کاراکتر (aaaaaa) یا دنباله (12345678، abcdefgh، 87654321)
const isRepeatedOrSequence = (text) => {
  if (text.length < 4) return false;

  if (/^(.)\1+$/.test(text)) return true;

  if (text.length < 5) return false;

  const diff = text.charCodeAt(1) - text.charCodeAt(0);

  if (Math.abs(diff) !== 1) return false;

  for (let i = 1; i < text.length; i += 1) {
    if (text.charCodeAt(i) - text.charCodeAt(i - 1) !== diff) return false;
  }

  return true;
};

const looksLikePersonalInfo = (password, values) => {
  const lower = password.toLowerCase();

  return values.some((value) => {
    const item = String(value || '')
      .trim()
      .toLowerCase();

    if (item.length < 4) return false;

    return lower.includes(item) || item.includes(lower);
  });
};

/**
 * @param {string} password
 * @param {{ username?: string, identifier?: string }} context
 * @returns {string | null} یک پیام هشدار (مهم‌ترین مورد) یا null
 */
export function getPasswordWarning(password, { username, identifier } = {}) {
  if (!password) return null;

  const normalized = normalizeDigits(password);

  if (COMMON_PASSWORDS.has(normalized.toLowerCase()) || isRepeatedOrSequence(normalized)) {
    return 'این رمز عبور بسیار رایج است و به‌راحتی حدس زده می‌شود';
  }

  if (/^\d+$/.test(normalized)) {
    return 'رمز عبور فقط شامل عدد است؛ ترکیب حروف و عدد امن‌تر است';
  }

  if (password.length < 8) {
    return 'رمز عبور کوتاه است؛ حداقل ۸ کاراکتر پیشنهاد می‌شود';
  }

  const emailName = identifier?.includes('@') ? identifier.split('@')[0] : identifier;

  if (looksLikePersonalInfo(password, [username, emailName])) {
    return 'رمز عبور شبیه نام کاربری یا اطلاعات شما است';
  }

  return null;
}
