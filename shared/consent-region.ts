/**
 * Countries/regions that require explicit user consent before analytics cookies
 * can be set. Covers GDPR (EU + EEA), UK GDPR, Swiss nFADP, Brazil LGPD,
 * and China PIPL (relevant since Sureay is a Chinese company).
 */
export const CONSENT_REQUIRED_COUNTRIES = new Set([
  // EU member states (GDPR)
  "AT", "BE", "BG", "CY", "CZ", "DE", "DK", "EE", "ES", "FI",
  "FR", "GR", "HR", "HU", "IE", "IT", "LT", "LU", "LV", "MT",
  "NL", "PL", "PT", "RO", "SE", "SI", "SK",
  // EEA non-EU (GDPR applies)
  "IS", "LI", "NO",
  // Other strict regimes
  "GB", // UK GDPR
  "CH", // Swiss nFADP
  "BR", // Brazil LGPD
  "CN", // China PIPL
]);
