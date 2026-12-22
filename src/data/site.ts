const base = import.meta.env.BASE_URL;

export const site = {
  name: 'Techflick Solutions',
  tagline: 'IT Services & Digital Marketing',
  logo: `${base}brand/techflick-mark-128.png`,
  logoLarge: `${base}brand/techflick-mark-192.png`,
  logoFull: `${base}brand/techflick-solutions-logo.jpg`,
  /**
   * Placeholder contact details. Add real channels here before launch.
   * Empty or example.com values are hidden, and the contact form shows a
   * notice instead of opening a draft to a placeholder inbox.
   */
  contact: {
    email: 'your-email@example.com',
    phone: '',
    instagram: '',
    linkedin: '',
  },
};

/** True when a contact value is set and is not a leftover placeholder. */
export function isConfigured(value: string): boolean {
  const trimmed = value.trim();
  return trimmed.length > 0 && !trimmed.includes('example.com') && !trimmed.includes('[');
}
