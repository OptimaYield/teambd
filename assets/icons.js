// BANIk AI — Complete SVG Icon Library (Zero Emojis)
export const ICONS = {
  starburst: (size = 24, color = 'var(--brand-coral)') => `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <g stroke="${color}" stroke-width="2" stroke-linecap="round">
        <line x1="12" y1="2.2" x2="12" y2="8.2"/><line x1="12" y1="15.8" x2="12" y2="21.8"/>
        <line x1="2.2" y1="12" x2="8.2" y2="12"/><line x1="15.8" y1="12" x2="21.8" y2="12"/>
        <line x1="5.1" y1="5.1" x2="9.3" y2="9.3"/><line x1="14.7" y1="14.7" x2="18.9" y2="18.9"/>
        <line x1="18.9" y1="5.1" x2="14.7" y2="9.3"/><line x1="9.3" y1="14.7" x2="5.1" y2="18.9"/>
        <line x1="7.1" y1="3.5" x2="10.1" y2="8.7"/><line x1="13.9" y1="15.3" x2="16.9" y2="20.5"/>
        <line x1="3.5" y1="16.9" x2="8.7" y2="13.9"/><line x1="15.3" y1="10.1" x2="20.5" y2="7.1"/>
      </g>
    </svg>`,

  appIcon: () => `
    <div style="width:40px;height:40px;border-radius:10px;background:var(--brand-coral-deep);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
      ${ICONS.starburst(24, '#FFFFFF')}
    </div>`,

  monogram: (color = 'currentColor', size = 26) => `
    <svg width="${size}" height="${size}" viewBox="0 0 36 28" fill="none" aria-hidden="true">
      <path d="M4 24V4h9.5c3.8 0 6.2 1.9 6.2 5 0 2.1-1.1 3.7-3 4.3 2.3.6 3.7 2.4 3.7 4.9 0 3.5-2.7 5.8-6.9 5.8H4zm4.3-12h4.7c1.6 0 2.6-.8 2.6-2.2s-1-2.2-2.6-2.2H8.3V12zm0 8.3h5.2c1.8 0 2.9-.9 2.9-2.4s-1.1-2.4-2.9-2.4H8.3v4.8z" fill="${color}"/>
      <path d="M23.5 4h4.2l5.8 20h-4.2L23.5 4z" fill="${color}"/>
    </svg>`,

  planFree: () => `
    <svg width="44" height="44" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <line x1="24" y1="42" x2="24" y2="18"/><circle cx="24" cy="12" r="6"/><circle cx="24" cy="12" r="2.2"/>
      <line x1="24" y1="30" x2="14" y2="24"/><circle cx="12" cy="23" r="2.6"/>
      <line x1="24" y1="30" x2="34" y2="24"/><circle cx="36" cy="23" r="2.6"/>
    </svg>`,

  planPro: () => `
    <svg width="44" height="44" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <line x1="24" y1="42" x2="24" y2="17"/><circle cx="24" cy="11" r="5.5"/><circle cx="24" cy="11" r="2"/>
      <line x1="24" y1="27" x2="13" y2="21"/><circle cx="11" cy="20" r="2.4"/>
      <line x1="24" y1="27" x2="35" y2="21"/><circle cx="37" cy="20" r="2.4"/>
      <line x1="24" y1="36" x2="13" y2="30"/><circle cx="11" cy="29" r="2.4"/>
      <line x1="24" y1="36" x2="35" y2="30"/><circle cx="37" cy="29" r="2.4"/>
    </svg>`,

  planMax: () => `
    <svg width="48" height="48" viewBox="0 0 52 52" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <line x1="26" y1="45" x2="26" y2="17"/><circle cx="26" cy="11" r="5.5"/><circle cx="26" cy="11" r="2"/>
      <line x1="26" y1="26" x2="15" y2="20"/><circle cx="13" cy="19" r="2.3"/>
      <line x1="26" y1="26" x2="37" y2="20"/><circle cx="39" cy="19" r="2.3"/>
      <line x1="26" y1="35" x2="14" y2="29"/><circle cx="12" cy="28" r="2.3"/>
      <line x1="26" y1="35" x2="38" y2="29"/><circle cx="40" cy="28" r="2.3"/>
      <line x1="26" y1="42" x2="10" y2="36"/><circle cx="8" cy="35" r="2.3"/>
      <line x1="26" y1="42" x2="42" y2="36"/><circle cx="44" cy="35" r="2.3"/>
    </svg>`,

  planTeam: () => `
    <svg width="44" height="44" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 18h32v22H8z"/><path d="M6 18l3-9h30l3 9"/>
      <path d="M14 18a4 4 0 0 1-8 0M22 18a4 4 0 0 1-8 0M30 18a4 4 0 0 1-8 0M38 18a4 4 0 0 1-8 0M42 18a2 2 0 0 1-4 0"/>
      <rect x="20" y="28" width="8" height="12"/><rect x="11" y="25" width="6" height="6"/>
    </svg>`,

  planEnterprise: () => `
    <svg width="44" height="44" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M10 40V14l18-6v32H10z"/><path d="M28 20h10v20H28z"/>
      <line x1="16" y1="20" x2="22" y2="20"/><line x1="16" y1="26" x2="22" y2="26"/>
      <rect x="16" y="32" width="6" height="8"/>
    </svg>`,

  google: () => `
    <svg width="18" height="18" viewBox="0 0 24 24">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/>
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.9-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z"/>
      <path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.2C.4 8.2 0 10 0 12s.4 3.8 1.2 5.4l4-3.1z"/>
      <path fill="#EA4335" d="M12 4.7c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.6l4 3.1c.9-2.9 3.6-5 6.8-5z"/>
    </svg>`,

  apple: () => `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
    </svg>`,
