import photo0 from '../../../assets/images/avatars/call-photo-0.png'
import photo1 from '../../../assets/images/avatars/call-photo-1.png'
import photo2 from '../../../assets/images/avatars/call-photo-2.png'
import photo3 from '../../../assets/images/avatars/call-photo-3.png'
import photo4 from '../../../assets/images/avatars/call-photo-4.png'
import { Avatar } from '../../../components/ui/Avatar'

interface Photo {
  src: string
  background: string
  /** Visible area inside the 24px disc (px), from the frame's "Intersect" shapes (3:3860). */
  box: { x: number; y: number; w: number; h: number }
  /** Image size and offset as fractions of that area. */
  image: { w: number; h: number; x: number; y: number }
}

const PHOTOS: Record<string, Photo> = {
  'Priya Sharma': {
    src: photo0,
    background: '#FFE8CC',
    box: { x: 0, y: 1.2, w: 24, h: 22.8 },
    image: { w: 1.425, h: 1, x: -0.2125, y: 0 },
  },
  'Rohan Mehta': {
    src: photo1,
    background: '#C6EDE5',
    box: { x: 1.2, y: 0.84, w: 21.6, h: 23.16 },
    image: { w: 1.607, h: 1, x: -0.5188, y: 0 },
  },
  'Kabir Singh': {
    src: photo2,
    background: '#E1D7FD',
    box: { x: 3.1, y: 0, w: 19.2, h: 24 },
    image: { w: 1, h: 1.2, x: 0, y: -0.025 },
  },
  'Ananya Rao': {
    src: photo3,
    background: '#C6EDE5',
    box: { x: 2.2, y: 0, w: 19.6, h: 24 },
    image: { w: 1, h: 1.2247, x: 0, y: -0.0277 },
  },
  'Meera Iyer': {
    src: photo4,
    background: '#E7DEFD',
    box: { x: 0.2, y: 2.52, w: 22.8, h: 21.48 },
    image: { w: 1.895, h: 1.003, x: -0.4074, y: -0.0016 },
  },
}

/** 24px person avatar: the design's photo when we have one, initials otherwise. */
export function PhotoAvatar({ name, initial }: { name: string; initial: string }) {
  const p = PHOTOS[name]
  if (!p) return <Avatar initials={initial} size={24} alt={name} />
  return (
    <span
      role="img"
      aria-label={name}
      className="relative block size-6 shrink-0 overflow-hidden rounded-full"
      style={{ background: p.background }}
    >
      <span
        className="absolute overflow-hidden"
        style={{ left: p.box.x, top: p.box.y, width: p.box.w, height: p.box.h }}
      >
        <img
          src={p.src}
          alt=""
          className="absolute max-w-none"
          style={{
            width: `${p.image.w * 100}%`,
            height: `${p.image.h * 100}%`,
            left: `${p.image.x * 100}%`,
            top: `${p.image.y * 100}%`,
          }}
        />
      </span>
    </span>
  )
}
