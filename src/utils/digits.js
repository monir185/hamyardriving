// ارقام فارسی و عربی را انگلیسی می‌کند (برای شماره موبایل و کد تأیید)
const MAP = {};

for (let i = 0; i < 10; i += 1) {
  MAP[String.fromCharCode(0x06f0 + i)] = String(i); // ۰۱۲۳۴۵۶۷۸۹
  MAP[String.fromCharCode(0x0660 + i)] = String(i); // ٠١٢٣٤٥٦٧٨٩
}

export const toEnglishDigits = (value = '') => String(value).replace(/[۰-۹٠-٩]/g, (char) => MAP[char]);
