import { Sunrise, Sun, MoonStar, Check } from 'lucide-react'
import { DAILY_ROUTINE, IMAGES } from '../data/content'
import { Reveal, Eyebrow } from '../components/ui'
import { useLocalStorage } from '../hooks/useLocalStorage'

const ICONS = [Sunrise, Sun, MoonStar]
const NOTES = [
  'Begin before the world asks anything of you. Body first, then the day.',
  'The middle hours are where character is actually spent — presence is a workday practice.',
  'End deliberately: read, reflect, prepare. Tomorrow begins tonight.',
]

export default function Daily() {
  const todayKey = `daily-${new Date().toDateString()}`
  const [checked, setChecked] = useLocalStorage<string[]>(todayKey, [])
  const toggle = (item: string) => setChecked(checked.includes(item) ? checked.filter(c => c !== item) : [...checked, item])
  const total = DAILY_ROUTINE.reduce((n, r) => n + r.items.length, 0)
  const pct = Math.round((checked.length / total) * 100)

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-5 lg:px-8">
      <Reveal><Eyebrow>The Daily Gentleman</Eyebrow></Reveal>
      <Reveal delay={0.1}><h1 className="font-display text-5xl sm:text-6xl text-ivory mt-5">Philosophy, <span className="italic text-gold font-serif">kept on a Tuesday</span></h1></Reveal>
      <Reveal delay={0.15}><p className="text-silver max-w-2xl mt-5 leading-relaxed font-light">The objective is to turn philosophy into everyday behaviour. Tick each ritual as the day carries it — today's list resets at midnight, tomorrow remembers nothing but what you do.</p></Reveal>

      <div className="flex items-center gap-5 mt-10 border border-gold/25 bg-midnight px-6 py-5">
        <p className="font-display text-4xl text-gold">{pct}%</p>
        <div className="flex-1">
          <div className="h-2 bg-charcoal rounded-full overflow-hidden"><div className="h-full bg-gold transition-all duration-700" style={{ width: `${pct}%` }} /></div>
          <p className="text-[11px] tracking-[0.25em] uppercase text-stonewarm mt-2">{checked.length} of {total} rituals kept today · {new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        </div>
        {pct === 100 && <span className="hidden sm:inline-flex items-center gap-2 font-serif italic text-gold text-lg"><Check size={18} /> A day well kept.</span>}
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mt-8">
        {DAILY_ROUTINE.map((r, ri) => {
          const Icon = ICONS[ri]
          const kept = r.items.filter(i => checked.includes(`${r.time}:${i}`)).length
          return (
            <Reveal key={r.time} delay={ri * 0.12}>
              <section className="border border-white/10 bg-midnight h-full overflow-hidden">
                <div className="relative h-36 overflow-hidden">
                  <img src={[IMAGES.coffeeJournal, IMAGES.cityDusk, IMAGES.reading][ri]} alt="" className="w-full h-full object-cover img-cinematic" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/30 to-transparent" />
                  <div className="absolute bottom-3 left-5 flex items-center gap-3"><Icon className="text-gold" size={22} /><h2 className="font-display text-2xl text-ivory">{r.time}</h2><span className="text-[10px] tracking-[0.25em] uppercase text-champagne/80">{kept}/{r.items.length}</span></div>
                </div>
                <p className="px-6 pt-5 font-serif italic text-champagne/90 leading-relaxed">{NOTES[ri]}</p>
                <ul className="px-6 py-5 space-y-3.5">
                  {r.items.map(item => {
                    const key = `${r.time}:${item}`, on = checked.includes(key)
                    return (
                      <li key={key}>
                        <label className="flex items-center gap-3 cursor-pointer group">
                          <input type="checkbox" className="gentle-check" checked={on} onChange={() => toggle(key)} />
                          <span className={`text-[15px] leading-snug ${on ? 'text-stonewarm line-through' : 'text-ivory/90 group-hover:text-champagne'}`}>{item}</span>
                        </label>
                      </li>
                    )
                  })}
                </ul>
              </section>
            </Reveal>
          )
        })}
      </div>

      <Reveal>
        <div className="mt-10 border border-gold/20 bg-gradient-to-r from-charcoal/70 to-midnight p-8 sm:p-10 flex flex-col md:flex-row md:items-center gap-6">
          <p className="font-serif italic text-2xl text-ivory leading-snug flex-1">“We are what we repeatedly do. Excellence, then, is not an act but a habit.”</p>
          <a href="#/challenge" className="flex-none bg-gold text-obsidian px-7 py-3.5 text-[11px] tracking-[0.28em] uppercase font-semibold hover:bg-champagne transition-colors text-center">Now the 30-Day Challenge</a>
        </div>
      </Reveal>
    </div>
  )
}
