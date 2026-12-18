import { useState } from 'react'
import { Outlet } from 'react-router'
import { CallNotification } from './CallNotification'
import { DemoTimeControl } from './DemoTimeControl'
import { useMediaQuery } from '../../components/ui/useMediaQuery'
import Sidebar from './Sidebar'

export default function AppShell() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const isMobile = useMediaQuery('(max-width: 767px)')
  // Resizing up to tablet/desktop must not leave the drawer "open" for when the viewport shrinks again.
  if (!isMobile && drawerOpen) setDrawerOpen(false)
  return (
    <div className="mx-auto flex h-dvh max-w-[1440px] max-md:flex-col">
      <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border-subtle bg-surface-sunken px-4 md:hidden">
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={drawerOpen}
          aria-controls="app-sidebar"
          onClick={() => setDrawerOpen(true)}
          className="flex size-11 cursor-pointer items-center justify-center text-[20px] text-neutral-900"
        >
          ☰
        </button>
        <span className="text-[16px] font-semibold text-text-primary">Creators.app</span>
      </div>
      <Sidebar drawerOpen={drawerOpen} onCloseDrawer={() => setDrawerOpen(false)} />
      <main className="min-w-0 flex-1 overflow-y-auto bg-surface-raised">
        <Outlet />
      </main>
      <CallNotification />
      <DemoTimeControl />
    </div>
  )
}
