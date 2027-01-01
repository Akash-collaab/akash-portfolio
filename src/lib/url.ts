/**
 * Validates user-configured external links before binding them to `<a href>`.
 * Permits only explicit `http:` and `https:` URLs to prevent unsafe schemes
 * (`javascript:`, `data:`, `vbscript:`) or broken relative targets.
 */
export function isSafeExternalUrl(raw?: string): raw is string {
  if (!raw || raw.trim().length === 0) return false;
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
