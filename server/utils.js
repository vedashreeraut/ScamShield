export const normalize = (value = '') => {
  const v = String(value).trim().toLowerCase();
  // phone numbers: drop spaces, dashes and the +91 prefix
  if (/^\+?[\d\s-]{10,}$/.test(v)) return v.replace(/\D/g, '').slice(-10);
  return v.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
};

export const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
