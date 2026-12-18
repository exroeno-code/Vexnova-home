export const DISPLAY_NAME_MAX_LENGTH = 80;
export const EMAIL_MAX_LENGTH = 254;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}
export function isValidEmail(value: string): boolean {
  const email = normalizeEmail(value);
  return email.length > 0 && email.length <= EMAIL_MAX_LENGTH && EMAIL_PATTERN.test(email);
}
export function normalizeDisplayName(value: string): string {
  const normalized = Array.from(value, (char) => {
    const code = char.charCodeAt(0);
    return code < 32 || code === 127 ? " " : char;
  })
    .join("")
    .replace(/\s+/g, " ")
    .trim();

  return Array.from(normalized).slice(0, DISPLAY_NAME_MAX_LENGTH).join("");
}
export function suggestDisplayName(metadata: Record<string, unknown> | undefined): string {
  const candidate = metadata?.["full_name"] ?? metadata?.["name"];
  return typeof candidate === "string" ? normalizeDisplayName(candidate) : "";
}
export function initialsFor(displayName: string, email: string): string {
  const source = displayName || email.split("@")[0] || "";
  const parts = source.split(/[\s._-]+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "") || source.slice(0, 2)).toUpperCase() || "V";
}
