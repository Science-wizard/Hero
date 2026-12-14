import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Feather, ArrowRight } from 'lucide-react'

export const NAV = [
  { href: '#/', label: 'Home' },
  { href: '#/pillars', label: 'The Seven Pillars' },
  { href: '#/library', label: 'Library' },
  { href: '#/challenge', label: '30-Day Challenge' },
  { href: '#/assessment', label: 'Assessment' },
  { href: '#/experiences', label: 'The Atelier' },
  { href: '#/daily', label: 'Daily Gentleman' },
  { href: '#/dashboard', label: 'My Dashboard' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [route, setRoute] = useState(location.hash || '#/')
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    const onHash = () => { setRoute(location.hash || '#/'); setOpen(false) }
    window.addEventListener('scroll', onScroll); window.addEventListener('hashchange', onHash)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('hashchange', onHash) }
  }, [])
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'bg-obsidian/90 backdrop-blur-md border-b border-gold/15' : 'bg-gradient-to-b from-black/70 to-transparent'}`}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-[72px] flex items-center justify-between">
        <a href="#/" className="flex items-center gap-3 group" aria-label="The Gentleman — home">
          <span className="w-10 h-10 grid place-items-center border border-gold/50 font-display text-gold text-xl group-hover:bg-gold group-hover:text-obsidian transition-all">H</span>
          <span className="leading-none">
            <span className="block font-display tracking-[0.28em] text-sm text-ivory">THE GENTLEMAN</span>
            <span className="block text-[9px] tracking-[0.4em] uppercase text-gold mt-1">The Art of Becoming</span>
          </span>
        </a>
        <nav className="hidden xl:flex items-center gap-7" aria-label="Primary">
          {NAV.slice(1, 7).map(n => (
            <a key={n.href} href={n.href} className={`text-[11px] tracking-[0.22em] uppercase transition-colors hover:text-gold ${route === n.href ? 'text-gold' : 'text-ivory/80'}`}>{n.label}</a>
          ))}
          <a href="#/dashboard" className="border border-gold/60 text-champagne px-4 py-2 text-[11px] tracking-[0.22em] uppercase hover:bg-gold hover:text-obsidian transition-all">My Dashboard</a>
        </nav>
        <button className="xl:hidden text-ivory p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X size={24} /> : <Menu size={24} />}</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="xl:hidden bg-obsidian/97 backdrop-blur border-b border-gold/20" aria-label="Mobile">
            <div className="px-6 py-4 flex flex-col">
              {NAV.map(n => <a key={n.href} href={n.href} className="py-3 font-serif text-xl text-ivory border-b border-white/5 flex justify-between items-center">{n.label}<ArrowRight size={16} className="text-gold" /></a>)}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-gold/15 bg-midnight">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <p className="font-display tracking-[0.28em] text-ivory">THE GENTLEMAN</p>
            <p className="text-[10px] tracking-[0.4em] uppercase text-gold mt-1">Refine · Expand · Strengthen · Deepen</p>
            <p className="mt-5 font-serif italic text-champagne/80 text-lg leading-snug">“The finest form of masculinity is not the ability to stand above others, but to stand firmly within yourself while treating others with dignity.”</p>
          </div>
          <nav className="flex flex-col gap-2.5" aria-label="Footer pillars">
            <p className="text-[11px] tracking-[0.3em] uppercase text-gold mb-2">The Seven Pillars</p>
            {['physical|I · Physical Excellence', 'presence|II · Masculine Presence', 'intellect|III · Intellectual Sophistication', 'emotional|IV · Emotional Intelligence', 'social|V · Social Charisma', 'romance|VI · Romantic Depth', 'character|VII · Character & Integrity'].map(s => {
              const [id, label] = s.split('|')
              return <a key={id} href={`#/pillar/${id}`} className="text-sm text-silver hover:text-champagne transition-colors">{label}</a>
            })}
          </nav>
          <nav className="flex flex-col gap-2.5" aria-label="Footer practices">
            <p className="text-[11px] tracking-[0.3em] uppercase text-gold mb-2">The Practice</p>
            {[['#/library', 'The Gentleman’s Library'], ['#/challenge', 'The 30-Day Challenge'], ['#/assessment', 'Personality Assessment'], ['#/experiences', 'The Atelier — Conversation, Style & Mirror'], ['#/daily', 'The Daily Gentleman'], ['#/dashboard', 'My Dashboard & Journal']].map(([h, l]) =>
              <a key={h} href={h} className="text-sm text-silver hover:text-champagne transition-colors">{l}</a>)}
            <p className="mt-4 flex items-center gap-2 text-xs text-stonewarm"><Feather size={14} className="text-gold" /> Progress is saved privately in your browser.</p>
          </nav>
        </div>
        <div className="hairline my-10" />
        <p className="text-center text-[11px] tracking-[0.3em] uppercase text-stonewarm">Become someone whose company is a privilege</p>
      </div>
    </footer>
  )
}
