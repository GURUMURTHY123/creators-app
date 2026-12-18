import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import { createPortal } from 'react-dom'
import { useDialogBehaviour, useScrollLock } from '../../components/overlay/useDialogBehaviour'
import { Button } from '../../components/ui/Button'
import { Icon } from '../../components/ui/Icon'
import { profileCopy } from './copy'

const PREVIEW = 376
const RING = 278
const RING_INSET = (PREVIEW - RING) / 2
const OUTPUT = 400
/** Slider position that shows the photo at "cover" size (thumb at 75px of the 312px track, 1:2506). */
const DEFAULT_ZOOM = 0.255
/** Growth from the smallest photo (just covering the ring) to the largest; puts DEFAULT_ZOOM at cover size. */
const ZOOM_RATIO = (PREVIEW / RING) ** (1 / DEFAULT_ZOOM)

interface Point {
  x: number
  y: number
}

interface CropModalProps {
  /** Object URL of the chosen file. */
  src: string
  onCancel: () => void
  onSave: (dataUrl: string) => void
  /** The file passed validation but could not be decoded as an image. */
  onError: () => void
}

/** Crop dialog (1:2506): 440px card over a 17% white scrim, 376px preview with a 278px circular ring. */
export function CropModal({ src, onCancel, onSave, onError }: CropModalProps) {
  const onErrorRef = useRef(onError)
  useEffect(() => {
    onErrorRef.current = onError
  }, [onError])
  const imageRef = useRef<HTMLImageElement | null>(null)
  const drag = useRef<{ pointer: Point; origin: Point } | null>(null)
  const [natural, setNatural] = useState<{ w: number; h: number } | null>(null)
  const [zoom, setZoom] = useState(DEFAULT_ZOOM)
  const [pos, setPos] = useState<Point>({ x: 0, y: 0 })

  useEffect(() => {
    let cancelled = false
    const img = new Image()
    img.onload = () => {
      if (cancelled) return
      imageRef.current = img
      const w = img.naturalWidth
      const h = img.naturalHeight
      const scale = scaleFor(w, h, DEFAULT_ZOOM)
      setNatural({ w, h })
      setPos(
        clampPos(
          { x: (PREVIEW - w * scale) / 2, y: (PREVIEW - h * scale) / 2 },
          w * scale,
          h * scale,
        ),
      )
    }
    img.onerror = () => {
      if (!cancelled) onErrorRef.current()
    }
    img.src = src
    return () => {
      cancelled = true
    }
  }, [src])

  const scale = useMemo(() => (natural ? scaleFor(natural.w, natural.h, zoom) : 1), [natural, zoom])

  function changeZoom(next: number) {
    if (!natural) return
    const nextScale = scaleFor(natural.w, natural.h, next)
    // Keep the photo point under the preview centre fixed while zooming.
    const centre = PREVIEW / 2
    const ratio = nextScale / scale
    const moved = { x: centre - (centre - pos.x) * ratio, y: centre - (centre - pos.y) * ratio }
    setZoom(next)
    setPos(clampPos(moved, natural.w * nextScale, natural.h * nextScale))
  }

  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { pointer: { x: e.clientX, y: e.clientY }, origin: pos }
  }

  function onPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    if (!drag.current || !natural) return
    const { pointer, origin } = drag.current
    setPos(
      clampPos(
        { x: origin.x + e.clientX - pointer.x, y: origin.y + e.clientY - pointer.y },
        natural.w * scale,
        natural.h * scale,
      ),
    )
  }

  function save() {
    const img = imageRef.current
    if (!img || !natural) return
    const canvas = document.createElement('canvas')
    canvas.width = OUTPUT
    canvas.height = OUTPUT
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, OUTPUT, OUTPUT)
    ctx.drawImage(
      img,
      (RING_INSET - pos.x) / scale,
      (RING_INSET - pos.y) / scale,
      RING / scale,
      RING / scale,
      0,
      0,
      OUTPUT,
      OUTPUT,
    )
    onSave(canvas.toDataURL('image/jpeg', 0.9))
  }

  return (
    <DialogShell title={profileCopy.crop.title} hint={profileCopy.crop.hint} onClose={onCancel}>
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
        className="relative mx-auto mt-5 size-[376px] max-w-full cursor-grab touch-none overflow-hidden rounded-[12px] bg-surface-upload-failed select-none active:cursor-grabbing"
        data-testid="crop-preview"
      >
        {natural && (
          <img
            src={src}
            alt=""
            draggable={false}
            className="pointer-events-none absolute max-w-none"
            style={{ left: pos.x, top: pos.y, width: natural.w * scale, height: natural.h * scale }}
          />
        )}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-crop-dim" />
        <div
          aria-hidden
          className="pointer-events-none absolute rounded-full border-2 border-white"
          style={{ left: RING_INSET, top: RING_INSET, width: RING, height: RING }}
        />
      </div>
      <div className="mt-5 grid h-5 grid-cols-[30px_1fr_34px] items-center">
        <Icon name="image" size={13} className="ml-[1.5px] text-text-primary" />
        <input
          type="range"
          aria-label={profileCopy.crop.zoom}
          min={0}
          max={1}
          step={0.001}
          value={zoom}
          onChange={(e) => changeZoom(Number(e.target.value))}
          className="zoom-slider w-full"
        />
        <Icon name="image" size={16.2} className="ml-auto mr-[1.9px] text-text-primary" />
      </div>
      <Actions
        onCancel={onCancel}
        onConfirm={save}
        confirmLabel={profileCopy.crop.save}
        disabled={!natural}
      />
    </DialogShell>
  )
}

/** Upload failed dialog (1:1728). */
export function FailedModal({ onCancel, onRetry }: { onCancel: () => void; onRetry: () => void }) {
  return (
    <DialogShell title={profileCopy.failed.title} hint={profileCopy.failed.hint} onClose={onCancel}>
      <div className="relative mx-auto mt-5 flex size-[376px] max-w-full flex-col items-center justify-center rounded-[12px] bg-surface-upload-failed pb-10">
        <span className="flex size-14 items-center justify-center rounded-full bg-surface-raised text-text-primary">
          <Icon name="warning" size={24.5} />
        </span>
        <p className="mt-[13.6px] text-[14px] leading-[17px] font-medium text-text-primary">
          {profileCopy.failed.title}
        </p>
      </div>
      <Actions onCancel={onCancel} onConfirm={onRetry} confirmLabel={profileCopy.failed.retry} />
    </DialogShell>
  )
}

function Actions({
  onCancel,
  onConfirm,
  confirmLabel,
  disabled,
}: {
  onCancel: () => void
  onConfirm: () => void
  confirmLabel: string
  disabled?: boolean
}) {
  return (
    <div className="mt-5 grid grid-cols-[158px_206px] justify-between gap-3">
      <button
        type="button"
        onClick={onCancel}
        className="h-[45px] cursor-pointer text-[14px] leading-[17px] font-medium text-text-secondary"
      >
        {profileCopy.crop.cancel}
      </button>
      <Button
        variant="primary"
        size="lg"
        className="font-medium"
        onClick={onConfirm}
        disabled={disabled}
      >
        {confirmLabel}
      </Button>
    </div>
  )
}

function DialogShell({
  title,
  hint,
  onClose,
  children,
}: {
  title: string
  hint: string
  onClose: () => void
  children: ReactNode
}) {
  const dialogRef = useRef<HTMLDivElement>(null)
  useDialogBehaviour(true, onClose, dialogRef)
  useScrollLock(true)
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-white/17 p-4 md:pt-40">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="crop-title"
        tabIndex={-1}
        className="font-inter w-full max-w-[440px] rounded-crop bg-surface-raised p-8 text-center shadow-crop-card outline-none"
      >
        <h2
          id="crop-title"
          className="mt-[0.5px] text-[22px] leading-[26px] font-bold text-text-primary"
        >
          {title}
        </h2>
        <p className="mx-auto mt-[20.2px] max-w-[346px] text-[13px] leading-4 text-text-secondary">
          {hint}
        </p>
        {children}
      </div>
    </div>,
    document.body,
  )
}

/**
 * Zoom 0 shows the photo just covering the ring; DEFAULT_ZOOM shows it covering the whole preview
 * (as drawn in 1:2506); the range grows exponentially from there.
 */
function scaleFor(w: number, h: number, zoom: number): number {
  const ringFit = RING / Math.min(w, h)
  return ringFit * ZOOM_RATIO ** zoom
}

/** Keeps the photo covering the ring. */
function clampPos(p: Point, width: number, height: number): Point {
  const minX = RING_INSET + RING - width
  const minY = RING_INSET + RING - height
  return {
    x: Math.min(RING_INSET, Math.max(minX, p.x)),
    y: Math.min(RING_INSET, Math.max(minY, p.y)),
  }
}
