import type { ReactNode } from 'react'

type WindowBarProps = {
  children?: ReactNode
  className?: string
}

export default function WindowBar({ children, className = '' }: WindowBarProps) {
  return (
    <div
      className={`flex items-center gap-3 border-b border-border bg-muted px-4 py-2.5 ${className}`}
      aria-hidden="true"
    >
      <div className="flex items-center gap-1.5">
        <span className="size-2.5 rounded-full bg-[#1E3A8A] ring-1 ring-white/20" />
        <span className="size-2.5 rounded-full bg-[#D1D5DB]" />
        <span className="size-2.5 rounded-full bg-[#111827] ring-1 ring-white/20" />
      </div>
      {children}
    </div>
  )
}
