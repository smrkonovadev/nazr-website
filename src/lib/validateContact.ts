const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

/**
 * Validates an "Email or WhatsApp" value.
 * Accepts a proper email (name@domain.com) or a phone number:
 * a 10-digit Indian mobile (starting 6-9), optionally prefixed with +91 / 91 / 0,
 * or any international number in +<country code><number> form (8–15 digits).
 * Returns an error message, or null if valid.
 */
export function validateContact(raw: string): string | null {
  const value = raw.trim();
  if (!value) return "Please enter your email or WhatsApp number.";

  if (value.includes("@")) {
    return EMAIL_RE.test(value) ? null : "Please enter a valid email, like name@gmail.com.";
  }

  if (/[a-zA-Z]/.test(value)) {
    return "Please enter a valid email (name@gmail.com) or phone number.";
  }

  // Allow spaces, dashes, dots and brackets as separators.
  if (!/^\+?[\d\s\-().]+$/.test(value)) {
    return "Please enter a valid phone number.";
  }

  const hasPlus = value.startsWith("+");
  const digits = value.replace(/\D/g, "");

  // Indian mobile: 10 digits starting 6-9, optionally with 91 or 0 prefix.
  const indian = digits.replace(/^(91|0)(?=\d{10}$)/, "");
  if (/^[6-9]\d{9}$/.test(indian) && (!hasPlus || digits.startsWith("91"))) {
    return null;
  }

  // Other international numbers must use +country code.
  if (hasPlus && !digits.startsWith("91") && /^\d{8,15}$/.test(digits)) {
    return null;
  }

  return "Please enter a valid 10-digit mobile number.";
}

export function validateName(raw: string): string | null {
  const value = raw.trim();
  if (!value) return "Please tell us your name.";
  if (value.length < 2) return "Name looks too short.";
  if (!/^[\p{L}][\p{L}\s.'-]*$/u.test(value)) return "Name can only contain letters.";
  return null;
}
