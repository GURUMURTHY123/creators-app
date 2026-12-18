// Natural size (SVG root width/height) of every icon in src/assets/icons.
// Keep in sync with the folder: one entry per file, keyed by file name.
export const ICONS = {
  'apple': { width: 16.84, height: 20 },
  'arrow-left': { width: 10.5, height: 8.76 },
  'arrow-up-right': { width: 7.8, height: 7.88 },
  'bell': { width: 12, height: 13 },
  'book-open': { width: 14, height: 12 },
  'broadcast': { width: 13.2, height: 9.18 },
  'calendar': { width: 12, height: 13 },
  'caret-down': { width: 8.25, height: 4.51 },
  'caret-left': { width: 5.25, height: 9.62 },
  'caret-right': { width: 5.25, height: 9.62 },
  'chart-bar': { width: 13, height: 11.5 },
  'chat-circle-dots': { width: 13, height: 13 },
  'check': { width: 10.2, height: 7.31 },
  'chevron-right': { width: 6, height: 11 },
  'clock': { width: 9, height: 8.94 },
  'credit-card': { width: 16.6, height: 11.88 },
  'currency-circle-dollar': { width: 12.2, height: 12.18 },
  'device-mobile': { width: 9, height: 14 },
  'envelope': { width: 13, height: 10 },
  'eye': { width: 18.75, height: 12.5 },
  'globe': { width: 11.4, height: 11.38 },
  'google': { width: 19.6, height: 20 },
  'handshake': { width: 15.97, height: 11 },
  'house': { width: 12, height: 12.5 },
  'image': { width: 10.7, height: 9.06 },
  'images': { width: 13, height: 11 },
  'lightning': { width: 11, height: 15 },
  'link-simple': { width: 11.4, height: 11.38 },
  'paper-plane-tilt': { width: 7.7, height: 7.69 },
  'phone': { width: 9.4, height: 9.38 },
  'push-pin': { width: 7.2, height: 7.14 },
  'seal-check': { width: 7.6, height: 7.69 },
  'shield': { width: 10.4, height: 10.94 },
  'sparkle': { width: 14.5, height: 14.5 },
  'trend-up': { width: 13.8, height: 8.5 },
  'user': { width: 30, height: 37.51 },
  'video-camera': { width: 13.1, height: 7.88 },
  'wallet': { width: 12.5, height: 11 },
  'warning': { width: 12.26, height: 10.94 },
} as const

export type IconName = keyof typeof ICONS

/** Multicolour icons render as <img>; all others render as a CSS mask in currentColor. */
export const MULTICOLOR_ICONS: ReadonlySet<IconName> = new Set<IconName>(['google'])
