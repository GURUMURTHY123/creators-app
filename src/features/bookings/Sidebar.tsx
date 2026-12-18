import { useEffect, useRef, useState } from 'react'
import { NavLink, useNavigate } from 'react-router'
import { SEED_USER } from '../../api/seed'
import { Avatar } from '../../components/ui/Avatar'
import { Badge } from '../../components/ui/Badge'
import { Icon, type IconName } from '../../components/ui/Icon'
import { cn } from '../../components/ui/cn'
import { useDialogBehaviour, useScrollLock } from '../../components/overlay/useDialogBehaviour'
import { Popover } from '../../components/overlay/Popover'
import { useMediaQuery } from '../../components/ui/useMediaQuery'
import { useSession } from '../auth/session'

interface NavItem {
  label: string
  icon: IconName
  /** Icon colour differs per item in the frame (#5F5F69 vs #353241). */
  muted: boolean
  to?: string
  badge?: string
}

const GROUPS: { label: string; items: NavItem[] }[] = [
  {
    label: 'OVERVIEW',
    items: [
      { label: 'Home', icon: 'house', muted: true },
      { label: 'Bookings', icon: 'calendar', muted: true, to: '/bookings' },
      { label: 'Messages', icon: 'chat-circle-dots', muted: false },
      { label: 'Analytics', icon: 'chart-bar', muted: true },
    ],
  },
  {
    label: 'MAIN',
    items: [
      { label: 'Brands & Work', icon: 'handshake', muted: true, badge: '3' },
      { label: 'DM Automation', icon: 'lightning', muted: false },
      { label: 'Scheduling Posts', icon: 'images', muted: false },
    ],
  },
  {
    label: 'MORE',
    items: [
      { label: 'Wallet & Earnings', icon: 'wallet', muted: true },
      { label: 'Learn & Earn', icon: 'book-open', muted: false },
    ],
  },
]

const ITEM = 'sb-item flex h-11 w-full items-center text-left text-[16px] leading-[21px] text-text-primary'

function NavRow({ item }: { item: NavItem }) {
  return (
    <>
      <span className="flex w-[14px] shrink-0 justify-center">
        <Icon
          name={item.icon}
          className={item.muted ? 'text-icon-secondary' : 'text-icon-primary'}
        />
      </span>
      <span className="sb-label ml-[11px]">{item.label}</span>
      {item.badge && (
        <Badge tone="alert" className="sb-label ml-auto">
          {item.badge}
        </Badge>
      )}
    </>
  )
}

export interface SidebarProps {
  drawerOpen: boolean
  onCloseDrawer: () => void
}

export default function Sidebar({ drawerOpen, onCloseDrawer }: SidebarProps) {
  const { user } = useSession()
  const navigate = useNavigate()
  const account = user ?? SEED_USER
  const [expanded, setExpanded] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const accountRef = useRef<HTMLButtonElement>(null)

  const asideRef = useRef<HTMLElement>(null)
  const isMobile = useMediaQuery('(max-width: 767px)')
  const isRail = useMediaQuery('(min-width: 768px) and (max-width: 1279px)')
  const drawerActive = isMobile && drawerOpen
  useDialogBehaviour(drawerActive, onCloseDrawer, asideRef)
  useScrollLock(drawerActive)

  // The tablet rail collapses again on Escape, and when the viewport leaves the rail range.
  const railOpen = expanded && isRail
  useEffect(() => {
    if (!railOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setExpanded(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [railOpen])

  // Reset and sign out are routes so a page with unsaved changes can block them first.
  const reset = () => navigate('/reset')

  return (
    <>
      {drawerOpen && (
        <div
          aria-hidden
          className="fixed inset-0 z-30 bg-scrim/45 md:hidden"
          onClick={onCloseDrawer}
        />
      )}
      {railOpen && (
        <>
          {/* Keeps the rail's 72px in the layout while the expanded panel floats over it. */}
          <div aria-hidden className="w-[72px] shrink-0" />
          <div aria-hidden className="fixed inset-0 z-20" onClick={() => setExpanded(false)} />
        </>
      )}
      <aside
        ref={asideRef}
        id="app-sidebar"
        tabIndex={-1}
        inert={isMobile && !drawerOpen}
        role={drawerActive ? 'dialog' : undefined}
        aria-modal={drawerActive || undefined}
        aria-label={drawerActive ? 'Main menu' : undefined}
        data-expanded={expanded}
        className={cn(
          'sb relative flex shrink-0 outline-none flex-col overflow-y-auto border border-black/20 bg-surface-sunken px-5 pt-[24px] pb-[24px]',
          // mobile drawer
          'max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-40 max-md:w-[266px] max-md:transition-transform',
          drawerOpen ? 'max-md:translate-x-0' : 'max-md:-translate-x-full',
          // tablet rail / desktop
          'md:w-[266px] md:max-xl:w-[72px] md:max-xl:data-[expanded=true]:absolute md:max-xl:data-[expanded=true]:z-30 md:max-xl:data-[expanded=true]:h-dvh md:max-xl:data-[expanded=true]:w-[266px]',
        )}
      >
        <div className="hidden h-6 items-center gap-2 max-md:flex xl:flex">
          <Brand />
        </div>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-label="Toggle sidebar"
          aria-expanded={expanded}
          aria-controls="app-sidebar"
          className="hidden h-6 cursor-pointer items-center gap-2 text-left focus-visible:outline-2 focus-visible:outline-neutral-900 md:max-xl:flex"
        >
          <Brand />
        </button>

        <div className="sb-label mt-6">
          <p className="text-[12px] leading-4 text-text-tertiary">YOUR WEBSITE</p>
          <div className="mt-[14px] flex h-14 items-center rounded-[12px] border border-border-default bg-surface-raised px-[11px]">
            <Avatar initials="AK" size={32} tone="dark" />
            <span className="ml-[10px] font-manrope text-[13px] leading-[18px] font-medium text-text-primary">
              {account.website}
            </span>
            <Icon name="chevron-right" className="ml-auto mr-[5.5px] text-icon-secondary" />
          </div>
        </div>

        <nav className="mt-6 flex flex-col">
          {GROUPS.map((group, gi) => (
            <div key={group.label} className={gi > 0 ? 'mt-[23px]' : undefined}>
              <p className="sb-label px-[10px] text-[12px] leading-4 text-text-tertiary">
                {group.label}
              </p>
              <ul className="mt-[7px]">
                {group.items.map((item) => (
                  <li key={item.label} className={item.to ? 'my-px' : undefined}>
                    {item.to ? (
                      <NavLink
                        to={item.to}
                        onClick={() => {
                          onCloseDrawer()
                          setExpanded(false)
                        }}
                        className={({ isActive }) =>
                          cn(
                            ITEM,
                            'rounded-[8px] border',
                            isActive
                              ? 'border-border-default bg-surface-raised pl-[11px]'
                              : 'border-transparent pl-[11px]',
                          )
                        }
                      >
                        <NavRow item={item} />
                      </NavLink>
                    ) : (
                      <button
                        type="button"
                        className={cn(ITEM, 'cursor-pointer pl-[11px]', item.badge && 'pr-[10px]')}
                      >
                        <NavRow item={item} />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <button
          ref={accountRef}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="sb-account relative mt-auto flex h-[63px] shrink-0 cursor-pointer items-center rounded-[12px] border border-border-default bg-surface-raised px-[10px] text-left"
        >
          <Avatar initials={account.initials} size={32} tone="dark" />
          <span className="sb-label ml-3 h-[48px] w-[128px] overflow-hidden">
            <span className="block font-manrope text-[14px] leading-[19px] font-semibold text-text-primary">
              {account.name}
            </span>
            <span className="mt-[6px] block h-[15px] overflow-hidden font-manrope text-[11px] leading-[15px] break-all text-text-tertiary">
              {account.email}
            </span>
          </span>
          <span className="sb-label absolute top-[18px] right-[13px] flex flex-col gap-[12px] text-icon-secondary">
            <Icon name="caret-down" size={11} className="rotate-180" />
            <Icon name="caret-down" size={11} />
          </span>
        </button>
        <Popover
          anchor={accountRef}
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          placement="top-start"
          aria-label="Account menu"
          className="w-[223px] p-1"
        >
          <MenuItem onClick={() => {
            setMenuOpen(false)
            reset()
          }}>Reset demo data</MenuItem>
          <MenuItem
            onClick={() => {
              setMenuOpen(false)
              navigate('/signout')
            }}
          >
            Sign out
          </MenuItem>
        </Popover>
      </aside>
    </>
  )
}

function Brand() {
  return (
    <>
      <span className="size-6 shrink-0 rounded-[6px] bg-neutral-900" />
      <span className="sb-label text-[16px] leading-[21px] font-semibold text-text-primary">
        Creators.app
      </span>
    </>
  )
}

function MenuItem({ onClick, children }: { onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-10 max-md:h-11 w-full cursor-pointer items-center rounded-[8px] px-3 text-left text-[14px] leading-[18px] font-medium text-text-primary hover:bg-surface-sunken"
    >
      {children}
    </button>
  )
}
