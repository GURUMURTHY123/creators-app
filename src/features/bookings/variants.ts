/**
 * The calls page is drawn several times with small differences (3:3860 landing, 3:4414 after
 * a decline, 3:4941 with the ⋯ menu open, 3:5189 / 3:5424 join window and call started,
 * 3:4092 details panel open, 3:4641 decline modal open). The variant is derived from UI state
 * and only switches these layout props; there is one page component.
 */
export type PageVariant =
  'landing' | 'afterDecline' | 'menu' | 'join' | 'started' | 'details' | 'decline'

export interface VariantProps {
  avatar: 'photo' | 'letter'
  /** Show the fan's quoted message on request cards. */
  showQuote: boolean
  /** "1 other request for this time" chip on a request card. */
  showSlotConflict: boolean
  showStats: boolean
  /** Summary cards above the Next call card. */
  showSummary: boolean
  /** Check icon on the Accept button. */
  acceptIcon: boolean
  /** Brands / Fans toggle and "Schedule a brand call" in the header. */
  audienceToggle: boolean
  /** "Your booking link" card under the AI agent card. */
  linkCard: boolean
  /** Floating "Your booking page" pill. */
  linkPill: boolean
  /** 13px "Past calls" and 20px section spacing instead of 14px / 24px. */
  compact: boolean
  /** Space (px) between the header and the first block, and between the stats rule and the body. */
  topGap: 24 | 32
}

const LANDING: VariantProps = {
  avatar: 'photo',
  showQuote: false,
  showSlotConflict: true,
  showStats: true,
  showSummary: false,
  acceptIcon: false,
  audienceToggle: false,
  linkCard: false,
  linkPill: false,
  compact: false,
  topGap: 32,
}

const JOIN: VariantProps = {
  ...LANDING,
  avatar: 'letter',
  showSlotConflict: false,
  compact: true,
}

export const VARIANTS: Record<PageVariant, VariantProps> = {
  landing: LANDING,
  afterDecline: {
    ...LANDING,
    avatar: 'letter',
    showQuote: true,
    showSummary: true,
    acceptIcon: true,
    compact: true,
    topGap: 24,
  },
  menu: { ...LANDING, avatar: 'letter', showStats: false, compact: true },
  join: JOIN,
  started: JOIN,
  details: {
    ...LANDING,
    avatar: 'letter',
    showQuote: true,
    showStats: false,
    showSummary: true,
    acceptIcon: true,
    audienceToggle: true,
    linkPill: true,
    compact: true,
    topGap: 24,
  },
  decline: {
    ...LANDING,
    avatar: 'letter',
    showQuote: true,
    showStats: false,
    acceptIcon: true,
    audienceToggle: true,
    linkCard: true,
    compact: true,
  },
}
