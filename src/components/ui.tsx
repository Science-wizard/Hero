import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="flex items-center gap-3 text-[11px] tracking-[0.35em] uppercase text-gold"><span className="h-px w-10 bg-gold/60" />{children}</p>
}

export function ProgressRing({ value, size = 110, label, sub }: { value: number; size?: number; label: string; sub?: string }) {
  const r = (size - 12) / 2, c = 2 * Math.PI * r, clamped = Math.max(0, Math.min(100, value))
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#2a2a2a" strokeWidth="5" />
          <motion.circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#C6A36B" strokeWidth="5" strokeLinecap="round"
            strokeDasharray={c} initial={{ strokeDashoffset: c }} whileInView={{ strokeDashoffset: c - (clamped / 100) * c }}
            viewport={{ once: true }} transition={{ duration: 1.4, ease: 'easeOut' }} />
        </svg>
        <div className="absolute inset-0 grid place-items-center"><span className="font-display text-xl text-ivory">{Math.round(clamped)}%</span></div>
      </div>
      <p className="font-serif text-lg text-champagne leading-tight">{label}</p>
      {sub && <p className="text-[11px] tracking-widest uppercase text-stonewarm">{sub}</p>}
    </div>
  )
}

export function Bar({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <div className="flex justify-between text-[11px] tracking-[0.2em] uppercase text-silver mb-1.5"><span>{label}</span><span className="text-gold">{value}/5</span></div>
      <div className="h-1.5 bg-charcoal rounded-full overflow-hidden">
        <motion.div className="h-full bg-gradient-to-r from-gold/60 to-gold rounded-full" initial={{ width: 0 }}
          animate={{ width: `${value * 20}%` }} transition={{ duration: 0.9, ease: 'easeOut' }} />
      </div>
    </div>
  )
}

export function GoldButton({ children, onClick, href, outline }: { children: ReactNode; onClick?: () => void; href?: string; outline?: boolean }) {
  const cls = outline
    ? 'inline-flex items-center gap-2 border border-gold/60 text-champagne px-7 py-3.5 text-[11px] tracking-[0.3em] uppercase hover:bg-gold/10 hover:border-gold transition-all duration-300'
    : 'inline-flex items-center gap-2 bg-gold text-obsidian px-7 py-3.5 text-[11px] tracking-[0.3em] uppercase font-semibold hover:bg-champagne transition-all duration-300'
  if (href) return <a href={href} className={cls}>{children}</a>
  return <button onClick={onClick} className={cls}>{children}</button>
}
