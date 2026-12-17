import config from '../data/services.json';
export const contactEndpoint = /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9_-]+$/.test(config.contactEndpoint) ? config.contactEndpoint : '';
export const analyticsEndpoint = /^https:\/\/[a-zA-Z0-9.-]+\.workers\.dev\/?$/.test(config.analyticsEndpoint) ? config.analyticsEndpoint.replace(/\/$/, '') : '';
export const privacyKey = 'portfolio-analytics-opt-out';
export function optedOut() {
  try { return localStorage.getItem(privacyKey) === '1'; } catch { return false; }
}
export function respectsPrivacy() {
  return optedOut() || navigator.doNotTrack === '1' || (navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl === true;
}
