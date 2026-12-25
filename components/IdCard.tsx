'use client'

import { animate, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import type { PanInfo } from 'framer-motion'
import { useCallback, useEffect, useRef } from 'react'
import { PROFILE } from '@/lib/data'
import WindowBar from './WindowBar'

const BARCODE = [2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 1, 3, 2, 1, 4, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 4, 1, 2, 3, 1, 1, 2]

const STACK = ['React', 'PHP', 'MySQL', 'JavaScript', 'Tailwind CSS']

function Lanyard() {
  return (
    <div className="flex flex-col items-center" aria-hidden="true">
      <div className="h-24 w-3.5 bg-gradient-to-b from-[#1E3A8A] to-[#2b4fb3] shadow-sm sm:h-28 dark:from-[#3b6bd6] dark:to-[#60A5FA]" />
      <div className="-mb-2 h-4 w-9 rounded-sm bg-[#D1D5DB] shadow ring-1 ring-black/10" />
      <div className="-mb-3 h-5 w-5 rounded-full border-[3px] border-[#9ca3af] bg-transparent" />
    </div>
  )
}

function CardFront() {
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border-2 border-[#1E3A8A] bg-card shadow-xl shadow-black/15 [backface-visibility:hidden] dark:border-[#60A5FA]">
      <WindowBar>
        <span className="text-[10px] font-semibold tracking-widest text-muted-foreground">DEVELOPER • ID CARD</span>
      </WindowBar>
      <div className="flex flex-1 flex-col items-center gap-3 px-5 pb-4 pt-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={PROFILE.photo}
          alt="Portrait of Zoross Magsayo"
          width={160}
          height={176}
          draggable={false}
          className="h-44 w-40 select-none rounded-xl border border-border object-cover object-top"
        />
        <div className="text-center">
          <p className="text-lg font-extrabold tracking-wide">{PROFILE.name}</p>
          <p className="text-sm font-medium text-brand">Full-Stack Developer</p>
        </div>
        <div className="mt-auto flex h-9 w-full items-stretch justify-center gap-[2px]" aria-hidden="true">
          {BARCODE.map((w, i) => (
            <span key={i} className="bg-foreground" style={{ width: w * 1.5 }} />
          ))}
        </div>
      </div>
    </div>
  )
}

function CardBack() {
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border-2 border-[#1E3A8A] bg-card shadow-xl shadow-black/15 [backface-visibility:hidden] [transform:rotateY(180deg)] dark:border-[#60A5FA]">
      <WindowBar>
        <span className="text-[10px] font-semibold tracking-widest text-muted-foreground">DEVELOPER • ID CARD</span>
      </WindowBar>
      <div className="flex flex-1 flex-col items-center gap-3 px-5 pb-5 pt-4">
        <h3 className="text-base font-bold">My Stack</h3>
        <ul className="flex flex-wrap justify-center gap-1.5">
          {STACK.map((item) => (
            <li key={item} className="rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs font-medium">
              {item}
            </li>
          ))}
        </ul>
        <div className="my-auto rounded-lg border border-border bg-white p-2">
          {/* The QR image is generated from the public GitHub profile URL. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&format=svg&margin=12&data=${encodeURIComponent(PROFILE.github)}`}
            alt="QR code linking to my GitHub projects"
            width={160}
            height={160}
            className="size-40"
          />
        </div>
        <p className="text-xs font-medium text-muted-foreground">Scan to see my projects on GitHub</p>
      </div>
    </div>
  )
}

export default function IdCard() {
  const angle = useMotionValue(0)
  const idle = useRef<ReturnType<typeof animate> | null>(null)
  const swing = useRef<ReturnType<typeof animate> | null>(null)
  const moved = useRef(false)
  const flips = useRef(0)

  const flip = useMotionValue(0)
  const tiltX = useSpring(0, { stiffness: 150, damping: 15 })
  const tiltY = useSpring(0, { stiffness: 150, damping: 15 })
  const rotateX = tiltX
  const rotateY = useTransform([flip, tiltY], ([f, t]: number[]) => f + t)

  const startIdle = useCallback(() => {
    idle.current?.stop()
    idle.current = animate(angle, [angle.get(), 2.5, -2.5], {
      duration: 7,
      ease: 'easeInOut',
      repeat: Infinity,
      repeatType: 'mirror',
    })
  }, [angle])

  useEffect(() => {
    startIdle()
    return () => {
      idle.current?.stop()
      swing.current?.stop()
    }
  }, [startIdle])

  const stopAll = () => {
    idle.current?.stop()
    swing.current?.stop()
  }

  const onPanStart = () => {
    moved.current = false
    stopAll()
  }

  const onPan = (_: PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 4) moved.current = true
    angle.set(Math.max(-35, Math.min(35, -info.offset.x * 0.18)))
  }

  const onPanEnd = (_: PointerEvent, info: PanInfo) => {
    swing.current = animate(angle, 0, {
      type: 'spring',
      stiffness: 28,
      damping: 2.4,
      mass: 1,
      velocity: -info.velocity.x * 0.03,
      restDelta: 0.05,
      restSpeed: 0.2,
      onComplete: startIdle,
    })
  }

  const onClick = () => {
    if (moved.current) {
      moved.current = false
      return
    }
    flips.current += 1
    animate(flip, flips.current * 180, { type: 'spring', stiffness: 70, damping: 14 })
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    tiltY.set(px * 14)
    tiltX.set(-py * 14)
  }

  const resetTilt = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <motion.div
      style={{ rotate: angle, transformOrigin: '50% 0%', touchAction: 'pan-y' }}
      onPointerDown={() => {
        moved.current = false
      }}
      onPanStart={onPanStart}
      onPan={onPan}
      onPanEnd={onPanEnd}
      className="relative flex cursor-grab select-none flex-col items-center active:cursor-grabbing"
    >
      <Lanyard />
      <div
        role="button"
        tabIndex={0}
        aria-label="Developer ID card. Click to flip."
        onClick={onClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            moved.current = false
            onClick()
          }
        }}
        onPointerMove={onPointerMove}
        onPointerLeave={resetTilt}
        className="h-[27rem] w-64 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA] sm:w-72"
        style={{ perspective: 1100 }}
      >
        <motion.div className="relative size-full [transform-style:preserve-3d]" style={{ rotateX, rotateY }}>
          <CardFront />
          <CardBack />
        </motion.div>
      </div>
    </motion.div>
  )
}
