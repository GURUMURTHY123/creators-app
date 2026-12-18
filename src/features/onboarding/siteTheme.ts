import type { SiteColor, SiteFont } from '../../api/profile'

/** Customise options from frame 1:1909. Accent values live in theme.css as --color-site-*. */
export const COLOR_OPTIONS: { id: SiteColor; label: string }[] = [
  { id: 'purple', label: 'Purple' },
  { id: 'charcoal', label: 'Charcoal' },
  { id: 'orange', label: 'Orange' },
  { id: 'red', label: 'Red' },
]

export const FONT_OPTIONS: { id: SiteFont; label: string; family: string }[] = [
  { id: 'geist', label: 'Geist', family: 'var(--font-sans)' },
  { id: 'figtree', label: 'Figtree', family: 'var(--font-figtree)' },
  { id: 'dm-sans', label: 'DM Sans', family: 'var(--font-dm-sans)' },
  { id: 'urbanist', label: 'Urbanist', family: 'var(--font-urbanist)' },
]

export const websiteCopy = {
  title: "Here's your website",
  subtitle: 'Preview and customize the look — you can always change this later.',
  panelTitle: 'Make it yours',
  panelHint: 'Pick a look for your site. You can change this anytime.',
  color: 'Color',
  font: 'Font',
  benefits: [
    'Post exclusive content for your subscribers',
    'Sell memberships & one-off unlocks',
    'Replace every other bio link with this one',
  ],
  complete: 'Complete Building the Website',
  skip: 'Skip to Dashboard',
}
