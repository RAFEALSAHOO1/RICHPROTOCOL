// ─── AFFILIATE LINKS ────────────────────────────────────────────────────────
// Replace these with your actual affiliate URLs before deploying

export const AFFILIATE_LINKS = {
  trading:   '/access?module=trading',
  crypto:    '/access?module=crypto',
  affiliate: '/access?module=affiliate',
} as const

// ─── SITE META ───────────────────────────────────────────────────────────────

export const SITE = {
  name:        'RICH PROTOCOL',
  tagline:     'Trading. Crypto. Affiliate. Execution.',
  description: 'Elite money systems for those who operate differently.',
  url:         'https://richprotocol.com',
} as const

// ─── NAVIGATION ──────────────────────────────────────────────────────────────

export const NAV_LINKS = [
  { label: 'TRADING',   href: '/trading' },
  { label: 'CRYPTO',    href: '/crypto' },
  { label: 'AFFILIATE', href: '/affiliate' },
] as const

// ─── LOCAL STORAGE KEYS ──────────────────────────────────────────────────────

export const LS_KEYS = {
  disclaimerAccepted: 'rp_disclaimer_accepted',
} as const

// ─── TRADING PAGE DATA ────────────────────────────────────────────────────────

export const TRADING_RULES = [
  {
    num:   '01',
    title: 'DEFINE YOUR RISK FIRST',
    body:  'Before entering any trade, you know exactly what you can lose. Never exceed 1–2% of account per position.',
  },
  {
    num:   '02',
    title: 'WAIT FOR THE SETUP',
    body:  'No setup, no trade. Most opportunities are not opportunities. Patience is your real edge.',
  },
  {
    num:   '03',
    title: 'TRADE WITH THE TREND',
    body:  'The path of least resistance pays. Fighting the trend is ego. Follow structure. Follow price.',
  },
  {
    num:   '04',
    title: 'CUT LOSSES WITHOUT HESITATION',
    body:  'A stop loss is not a failure. It is capital preservation. You need that money for the next trade.',
  },
  {
    num:   '05',
    title: 'LET WINNERS RUN',
    body:  'Your potential profit must always exceed your risk. Minimum 2:1 reward-to-risk. Non-negotiable.',
  },
  {
    num:   '06',
    title: 'NO REVENGE TRADING',
    body:  'After a loss, step away. Emotional trades destroy accounts faster than any market can.',
  },
] as const

export const TRADING_STATS = [
  { value: '1–2%', label: 'Max risk per trade' },
  { value: '2:1',  label: 'Min reward / risk' },
  { value: '100%', label: 'Rule compliance required' },
] as const
