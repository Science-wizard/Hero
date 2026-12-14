import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowLeft, Quote, Check, Sparkles, AlertTriangle, ListChecks } from 'lucide-react'
import { PILLARS, GROOMING_CHECKLIST } from '../data/content'
import { Reveal, Eyebrow, GoldButton } from '../components/ui'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { PillarTile } from './Home'

export function PillarsIndex() {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-5 lg:px-8">
      <Reveal><Eyebrow>The Architecture of an Exceptional Man</Eyebrow></Reveal>
      <Reveal delay={0.1}><h1 className="font-display text-5xl sm:text-6xl text-ivory mt-5">The Seven <span className="italic text-gold font-serif">Pillars</span></h1></Reveal>
      <Reveal delay={0.2}><p className="text-silver max-w-2xl mt-5 leading-relaxed font-light">Seven interconnected dimensions — body, presence, mind, heart, society, romance and character. Each pillar is itself a curriculum: explanation, why it matters, common mistakes, a practical exercise and a reflection to sit with.</p></Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
        {PILLARS.map((p, i) => <Reveal key={p.id} delay={(i % 3) * 0.1}><PillarTile pillar={p} /></Reveal>)}
        <Reveal delay={0.15}>
          <div className="h-full border border-gold/25 bg-midnight p-7 flex flex-col justify-between min-h-[256px]">
            <p className="font-serif italic text-xl text-champagne leading-snug">“Become someone whose company is a privilege, not someone who desperately seeks the privilege of being accepted.”</p>
            <GoldButton href="#/assessment">Measure Where You Stand <ArrowRight size={14} /></GoldButton>
          </div>
        </Reveal>
      </div>
    </div>
  )
}

export function PillarPage({ id }: { id: string }) {
  const pillar = PILLARS.find(p => p.id === id) ?? PILLARS[0]
  const idx = PILLARS.indexOf(pillar)
  const prev = PILLARS[idx - 1], next = PILLARS[idx + 1]
  const [practice, setPractice] = useLocalStorage<Record<string, string | number>>('practice', {})
  const [grooming, setGrooming] = useLocalStorage<string[]>('grooming', [])
  const [openLesson, setOpenLesson] = useState(0)
  const count = typeof practice[pillar.id] === 'number' ? (practice[pillar.id] as number) : 0
  const doneToday = count > 0 && practice[`${pillar.id}-last`] === new Date().toDateString()

  const toggleGroom = (item: string) =>
    setGrooming(grooming.includes(item) ? grooming.filter(g => g !== item) : [...grooming, item])

  const markPractice = () => {
    const today = new Date().toDateString()
    setPractice({ ...practice, [pillar.id]: count + (doneToday ? 0 : 1), [`${pillar.id}-last`]: today })
  }

  return (
    <div>
      {/* hero band */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <img src={pillar.image} alt="" className="absolute inset-0 w-full h-full object-cover img-cinematic" style={{ objectPosition: '50% 30%' }} />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/70 to-obsidian/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-black/60" />
        <div className="relative max-w-5xl mx-auto px-5 lg:px-8">
          <a href="#/pillars" className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-silver hover:text-gold transition-colors"><ArrowLeft size={14} /> All Seven Pillars</a>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-display text-gold text-xl tracking-[0.4em] mt-10">PILLAR {pillar.numeral} OF VII</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="font-display text-5xl sm:text-7xl text-ivory mt-3 text-balance">{pillar.title}</motion.h1>
          <p className="font-serif italic text-2xl text-champagne mt-4 max-w-2xl">{pillar.subtitle}</p>
          <div className="flex flex-wrap items-center gap-4 mt-9">
            <GoldButton onClick={markPractice}>{doneToday ? <><Check size={15} /> Practised Today — Thank Yourself</> : <><Sparkles size={15} /> {pillar.practiceLabel}</>}</GoldButton>
            <span className="text-[11px] tracking-[0.25em] uppercase text-silver">{count} day{count === 1 ? '' : 's'} of practice recorded</span>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-5 lg:px-8 py-16">
        {/* intro */}
        <Reveal><div className="space-y-5">
          {pillar.intro.map((para, i) => <p key={i} className={`${i === 0 ? 'dropcap' : ''} font-serif text-[21px] leading-relaxed text-ivory/90`}>{para}</p>)}
        </div></Reveal>

        {/* quote */}
        <Reveal>
          <figure className="border-y border-gold/20 py-10 my-14 text-center">
            <Quote className="text-gold mx-auto" size={28} />
            <blockquote className="font-serif italic text-2xl sm:text-3xl text-champagne mt-4 text-balance">“{pillar.quote}”</blockquote>
            <figcaption className="text-[11px] tracking-[0.35em] uppercase text-stonewarm mt-4">— {pillar.quoteBy}</figcaption>
          </figure>
        </Reveal>

        {/* why */}
        <Reveal>
          <Eyebrow>Why It Matters</Eyebrow>
          <p className="font-serif text-2xl leading-relaxed text-ivory/90 mt-5">{pillar.why}</p>
        </Reveal>

        {/* lessons accordion */}
        <div className="mt-20">
          <Reveal><Eyebrow>The Curriculum</Eyebrow></Reveal>
          <h2 className="font-display text-4xl text-ivory mt-4 mb-8">Four movements of <span className="italic text-gold font-serif">{pillar.title}</span></h2>
          <div className="border border-white/10 divide-y divide-white/10">
            {pillar.lessons.map((l, i) => (
              <div key={l.heading} className="bg-midnight/60">
                <button onClick={() => setOpenLesson(openLesson === i ? -1 : i)} className="w-full flex items-center gap-5 px-6 py-5 text-left hover:bg-charcoal/50 transition-colors" aria-expanded={openLesson === i}>
                  <span className="font-display text-gold text-lg w-10 flex-none">{pillar.numeral}.{i + 1}</span>
                  <span className="font-serif text-2xl text-ivory flex-1">{l.heading}</span>
                  <motion.span animate={{ rotate: openLesson === i ? 45 : 0 }} className="text-gold text-2xl leading-none">+</motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {openLesson === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                      <div className="px-6 pb-7 pl-[76px]">
                        <p className="text-silver leading-relaxed font-light">{l.body}</p>
                        <ul className="mt-5 space-y-2.5">
                          {l.points.map(pt => <li key={pt} className="flex gap-3 text-[15px] text-ivory/85"><span className="text-gold mt-0.5 flex-none">✦</span>{pt}</li>)}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* grooming interactive only for physical */}
        {pillar.id === 'physical' && (
          <Reveal>
            <div className="mt-16 border border-gold/25 bg-midnight p-7 sm:p-9">
              <Eyebrow><ListChecks size={14} className="inline mr-1" /> Interactive · The Morning Grooming Checklist</Eyebrow>
              <p className="text-silver mt-4 font-light leading-relaxed">Tick each ritual as it becomes automatic. {grooming.length} of {GROOMING_CHECKLIST.length} kept today — progress persists in this browser.</p>
              <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3.5 mt-6">
                {GROOMING_CHECKLIST.map(item => (
                  <label key={item} className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="gentle-check" checked={grooming.includes(item)} onChange={() => toggleGroom(item)} />
                    <span className={`text-[15px] ${grooming.includes(item) ? 'text-stonewarm line-through' : 'text-ivory/90 group-hover:text-champagne'}`}>{item}</span>
                  </label>
                ))}
              </div>
              {grooming.length === GROOMING_CHECKLIST.length && <p className="mt-6 font-serif italic text-gold text-xl">Presentable, deliberate, unbothered. That is the standard.</p>}
            </div>
          </Reveal>
        )}

        {/* mistakes + exercise */}
        <div className="grid md:grid-cols-2 gap-6 mt-16">
          <Reveal>
            <div className="h-full border border-red-900/40 bg-midnight p-7">
              <p className="flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-red-300/80"><AlertTriangle size={15} /> Common Mistakes</p>
              <ul className="mt-5 space-y-3.5">
                {pillar.mistakes.map(m => <li key={m} className="flex gap-3 text-[15px] text-ivory/85 leading-relaxed"><span className="text-red-300/70 flex-none mt-0.5">—</span>{m}</li>)}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="h-full border border-gold/25 bg-midnight p-7">
              <p className="flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-gold"><Sparkles size={15} /> Exercise · {pillar.exercise.title}</p>
              <ol className="mt-5 space-y-3.5">
                {pillar.exercise.steps.map((s, i) => <li key={s} className="flex gap-3 text-[15px] text-ivory/85 leading-relaxed"><span className="font-display text-gold flex-none">{i + 1}.</span>{s}</li>)}
              </ol>
            </div>
          </Reveal>
        </div>

        {/* reflection */}
        <Reveal>
          <div className="mt-16 text-center border border-gold/20 bg-gradient-to-b from-charcoal/60 to-obsidian p-9 sm:p-12">
            <Eyebrow>Mastery Reflection</Eyebrow>
            <p className="font-serif text-2xl sm:text-[28px] leading-relaxed text-ivory mt-6 text-balance">{pillar.reflection}</p>
            <p className="text-silver text-sm mt-5 font-light">Sit with this question today. Then write the honest answer in your <a href="#/dashboard" className="text-gold underline decoration-gold/40 underline-offset-4 hover:text-champagne">journal</a>.</p>
          </div>
        </Reveal>

        {/* prev/next */}
        <nav className="flex flex-col sm:flex-row justify-between gap-4 mt-16" aria-label="Pillar navigation">
          {prev ? <a href={`#/pillar/${prev.id}`} className="group border border-white/10 hover:border-gold/40 px-6 py-4 transition-colors"><span className="block text-[10px] tracking-[0.3em] uppercase text-stonewarm">Previous · {prev.numeral}</span><span className="font-serif text-xl text-ivory group-hover:text-champagne">{prev.title}</span></a> : <span />}
          {next ? <a href={`#/pillar/${next.id}`} className="group text-right border border-gold/30 hover:border-gold px-6 py-4 transition-colors"><span className="block text-[10px] tracking-[0.3em] uppercase text-gold">Next Pillar · {next.numeral} <ArrowRight size={12} className="inline" /></span><span className="font-serif text-xl text-ivory">{next.title}</span></a>
            : <a href="#/assessment" className="group text-right border border-gold/30 hover:border-gold px-6 py-4 transition-colors"><span className="block text-[10px] tracking-[0.3em] uppercase text-gold">You have seen all seven</span><span className="font-serif text-xl text-ivory">Take the Assessment →</span></a>}
        </nav>
      </div>
    </div>
  )
}
