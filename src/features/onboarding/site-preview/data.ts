/** Static demo content for the preview (frame 1:1909). Positions are frame coordinates. */

/** Highlight label and x. */
export const HIGHLIGHTS = [
  ['Yoga', 98.5],
  ['Recipes', 135.9],
  ['Studio', 173.2],
  ['Q&A', 210.6],
  ['Travel', 247.9],
  ['Tips', 285.3],
] as const

/** Feed filter tabs after "All": label, x, width. */
export const FEED_TABS = [
  ['Members Only', 348.7, 71.41],
  ['Public', 426.2, 41.2],
] as const

/** Subscription plan cards. */
export const PLANS = [
  {
    y: 446.66,
    h: 98.34,
    name: 'Community',
    price: '₹199',
    desc: 'Community posts & Lives',
    nameY: 457.54,
    priceY: 471.96,
    moY: 476.7,
    moX: 672.9,
    descY: 492.65,
    btnY: 506.55,
    btnH: 27.19,
  },
  {
    y: 552.69,
    h: 95.59,
    name: 'Inner Circle',
    price: '₹599',
    desc: 'Everything + 1:1 access',
    nameY: 563.57,
    priceY: 578.54,
    moY: 583.28,
    moX: 675.9,
    descY: 597.58,
    btnY: 609.84,
    btnH: 27.18,
  },
] as const
