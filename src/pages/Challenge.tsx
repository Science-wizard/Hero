import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Trophy, RotateCcw, ChevronRight } from 'lucide-react'
import { WEEKS, CHALLENGES, IMAGES } from '../data/content'
import { Reveal, Eyebrow, ProgressRing } from '../components/ui'
import { useLocalStorage } from '../hooks/useLocalStorage'

export default function Challenge() {
  const [done, setDone] = useLocalStorage<number[]>('challenge', [])
  const [selected, setSelected] = useState(1)
  const today = Math.min(30, done.length + 1)
  const current = CHALLENGES.find(c => c.day === selected) ?? CHALLENGES[0]
  const toggle = (d: number) => setDone(done.includes(d) ? done.filter(x => x !== d) : [...done, d].sort((a, b) => a - b))
  const weekOf = (d: number) => Math.min(3, Math.floor((d - 1) / 7))

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-5 lg:px-8">
      <Reveal><Eyebrow>The Gentleman’s Challenge</Eyebrow></Reveal>
      <Reveal delay={0.1}><h1 className="font-display text-5xl sm:text-6xl text-ivory mt-5">Thirty days to a <span className="italic text-gold font-serif">quieter standard</span></h1></Reveal>
      <Reveal delay={0.2}><p className="text-silver max-w-2xl mt-5 leading-relaxed font-light">Philosophy becomes character only when practised. One considered act per day, in four weekly movements: foundation, confidence, emotional intelligence, and character with romance. Completion is saved here — refresh freely.</p></Reveal>

      <div className="grid lg:grid-cols-[1fr_380px] gap-8 mt-12 items-start">
        <div className="space-y-10">
          {WEEKS.map((w, wi) => (
            <section key={w.title}>
              <Reveal><div className="flex items-center gap-4 mb-4">
                <h2 className="font-serif text-2xl text-champagne">{w.title}</h2>
                <span className="h-px flex-1 bg-gold/20" />
                <span className="text-[11px] tracking-[0.25em] uppercase text-stonewarm">{w.days.filter(d => done.includes(d.day)).length}/7 kept</span>
              </div></Reveal>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {w.days.map(d => {
                  const isDone = done.includes(d.day)
                  return (
                    <button key={d.day} onClick={() => setSelected(d.day)} aria-pressed={selected === d.day}
                      className={`text-left border p-4 transition-all duration-300 ${selected === d.day ? 'border-gold bg-charcoal' : 'border-white/10 bg-midnight hover:border-gold/40'}`}>
                      <span className="flex items-center justify-between">
                        <span className="text-[10px] tracking-[0.3em] uppercase text-gold">Day {d.day}</span>
                        <span className={`w-6 h-6 grid place-items-center border ${isDone ? 'bg-gold text-obsidian border-gold' : 'border-gold/40 text-transparent'}`}><Check size={13} /></span>
                      </span>
                      <span className={`block mt-2.5 text-[15px] leading-snug ${isDone ? 'text-stonewarm line-through' : 'text-ivory/90'}`}>{d.title}</span>
                    </button>
                  )
                })}
                {wi === 3 && [29, 30].map(dn => {
                  const c = CHALLENGES.find(c => c.day === dn)!
                  const isDone = done.includes(dn)
                  return (
                    <button key={dn} onClick={() => setSelected(dn)} className={`text-left border p-4 transition-all ${selected === dn ? 'border-gold bg-charcoal' : 'border-gold/30 bg-midnight hover:border-gold/60'}`}>
                      <span className="flex items-center justify-between">
                        <span className="text-[10px] tracking-[0.3em] uppercase text-gold">Day {dn} ★</span>
                        <span className={`w-6 h-6 grid place-items-center border ${isDone ? 'bg-gold text-obsidian border-gold' : 'border-gold/40 text-transparent'}`}><Check size={13} /></span>
                      </span>
                      <span className={`block mt-2.5 text-[15px] leading-snug ${isDone ? 'text-stonewarm line-through' : 'text-champagne'}`}>{c.title}</span>
                    </button>
                  )
                })}
              </div>
            </section>
          ))}
          <Reveal>
            <div className="flex flex-wrap gap-3">
              <button onClick={() => setDone([])} className="inline-flex items-center gap-2 border border-white/20 text-silver px-5 py-2.5 text-[11px] tracking-[0.25em] uppercase hover:border-red-300/50 hover:text-red-200 transition-all"><RotateCcw size={14} /> Begin again</button>
              <a href="#/dashboard" className="inline-flex items-center gap-2 border border-gold/50 text-champagne px-5 py-2.5 text-[11px] tracking-[0.25em] uppercase hover:bg-gold hover:text-obsidian transition-all">See it on my dashboard <ChevronRight size={14} /></a>
            </div>
          </Reveal>
        </div>

        {/* detail panel */}
        <aside className="lg:sticky lg:top-24 space-y-5">
          <Reveal>
            <div className="border border-gold/25 bg-midnight p-7 text-center">
              <ProgressRing value={(done.length / 30) * 100} size={130} label={`${done.length} of 30 days kept`} sub={done.length === 30 ? 'The challenge is complete' : `Day ${today} awaits you`} />
              <div className="hairline my-6" />
              <p className="text-[10px] tracking-[0.3em] uppercase text-gold">{WEEKS[weekOf(selected)].title}</p>
              <p className="font-display text-2xl text-ivory mt-2">Day {current.day}</p>
              <p className="font-serif text-xl text-champagne leading-snug mt-3">“{current.title}”</p>
              <button onClick={() => toggle(current.day)} className={`mt-6 w-full py-3.5 text-[11px] tracking-[0.28em] uppercase font-semibold transition-all inline-flex items-center justify-center gap-2 ${done.includes(current.day) ? 'border border-gold text-gold hover:bg-gold/10' : 'bg-gold text-obsidian hover:bg-champagne'}`}>
                {done.includes(current.day) ? <><Check size={15} /> Kept — undo</> : <><Check size={15} /> Mark day kept</>}
              </button>
              <div className="flex justify-between mt-4">
                <button onClick={() => setSelected(Math.max(1, selected - 1))} disabled={selected === 1} className="text-[11px] tracking-[0.2em] uppercase text-silver hover:text-gold disabled:opacity-30">← Previous</button>
                <button onClick={() => setSelected(Math.min(30, selected + 1))} disabled={selected === 30} className="text-[11px] tracking-[0.2em] uppercase text-silver hover:text-gold disabled:opacity-30">Next →</button>
              </div>
            </div>
          </Reveal>
          {done.length === 30 ? (
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="border border-gold bg-gradient-to-b from-charcoal to-midnight p-7 text-center">
              <Trophy className="mx-auto text-gold" size={36} />
              <p className="font-display text-2xl text-ivory mt-3">Thirty days. Kept.</p>
              <p className="text-sm text-silver mt-2 leading-relaxed font-light">Now write your code — Day 30 asked for it, and the Dashboard is waiting to hold it.</p>
              <a href="#/dashboard" className="mt-5 inline-block bg-gold text-obsidian px-6 py-3 text-[11px] tracking-[0.28em] uppercase font-semibold hover:bg-champagne transition-colors">Write My Code</a>
            </motion.div>
          ) : (
            <div className="relative overflow-hidden border border-white/10 h-52">
              <img src={IMAGES.cityDusk} alt="" className="absolute inset-0 w-full h-full object-cover img-cinematic" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/95 to-transparent" />
              <p className="absolute bottom-0 p-6 font-serif italic text-lg text-ivory leading-snug">“Consistency is the difference between appearing impressive and actually being dependable.”</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
