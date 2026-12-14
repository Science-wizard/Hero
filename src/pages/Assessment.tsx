import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowLeft, RotateCcw, Compass } from 'lucide-react'
import { ASSESSMENT, PILLARS } from '../data/content'
import { Reveal, Eyebrow, ProgressRing, GoldButton } from '../components/ui'
import { useLocalStorage } from '../hooks/useLocalStorage'

const SCALE = ['Rarely', 'Occasionally', 'Sometimes', 'Often', 'Consistently']
const TOTAL = ASSESSMENT.reduce((n, a) => n + a.qs.length, 0)

export default function Assessment() {
  const [answers, setAnswers] = useLocalStorage<Record<string, number>>('assessment', {})
  const [step, setStep] = useState(0) // flat question index, TOTAL = results
  const flat = useMemo(() => ASSESSMENT.flatMap(a => a.qs.map(q => ({ ...a, q }))), [])
  const answered = Object.keys(answers).length
  const complete = answered >= TOTAL

  const scores = useMemo(() => ASSESSMENT.map(a => {
    const vals = a.qs.map((_, i) => answers[`${a.pillar}-${i}`] ?? 0)
    return { ...a, avg: vals.reduce((s, v) => s + v, 0) / a.qs.length, pct: (vals.reduce((s, v) => s + v, 0) / (a.qs.length * 5)) * 100 }
  }), [answers])

  const sorted = [...scores].sort((x, y) => y.pct - x.pct)
  const overall = scores.reduce((s, x) => s + x.pct, 0) / scores.length

  const setAnswer = (key: string, v: number) => setAnswers({ ...answers, [key]: v })
  const reset = () => { setAnswers({}); setStep(0) }

  if (step >= TOTAL) {
    return (
      <div className="pt-32 pb-24 max-w-6xl mx-auto px-5 lg:px-8">
        <Reveal><Eyebrow>Your Developmental Snapshot</Eyebrow></Reveal>
        <Reveal delay={0.1}><h1 className="font-display text-5xl sm:text-6xl text-ivory mt-5">Where you stand, <span className="italic text-gold font-serif">honestly</span></h1></Reveal>
        <Reveal delay={0.15}><p className="text-silver max-w-2xl mt-5 leading-relaxed font-light">This is a snapshot, not a judgment of worth. Every score below is a doorway: strengths to lean on, frontiers to develop — in that order.</p></Reveal>

        <div className="grid md:grid-cols-[280px_1fr] gap-8 mt-12 items-start">
          <Reveal><div className="border border-gold/25 bg-midnight p-8 grid place-items-center">
            <ProgressRing value={overall} size={170} label="Overall development" sub="Across the seven pillars" />
          </div></Reveal>
          <div className="space-y-3">
            {sorted.map((s, i) => {
              const pillar = PILLARS.find(p => p.id === s.pillar)!
              return (
                <Reveal key={s.pillar} delay={i * 0.06}>
                  <a href={`#/pillar/${s.pillar}`} className="group flex items-center gap-5 border border-white/10 bg-midnight hover:border-gold/40 px-5 py-4 transition-colors">
                    <span className="font-display text-gold text-xl w-8 flex-none">{pillar.numeral}</span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-serif text-lg text-ivory group-hover:text-champagne truncate">{s.label}</span>
                      <span className="block h-1.5 bg-charcoal rounded-full mt-2 overflow-hidden"><motion.span className="block h-full bg-gold rounded-full" initial={{ width: 0 }} whileInView={{ width: `${s.pct}%` }} viewport={{ once: true }} transition={{ duration: 1 }} /></span>
                    </span>
                    <span className="font-display text-champagne text-lg flex-none">{Math.round(s.pct)}%</span>
                    <ArrowRight size={16} className="text-gold flex-none group-hover:translate-x-1 transition-transform" />
                  </a>
                </Reveal>
              )
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5 mt-8">
          <Reveal><div className="h-full border border-gold/30 bg-midnight p-7">
            <p className="text-[11px] tracking-[0.3em] uppercase text-gold">Your strongest ground</p>
            <p className="font-serif text-2xl text-ivory mt-4 leading-snug">{sorted[0].label} &amp; {sorted[1].label}</p>
            <p className="text-silver text-sm mt-3 leading-relaxed font-light">Lead with these. They are the qualities people will feel first — and the foundation from which the harder work becomes possible.</p>
          </div></Reveal>
          <Reveal delay={0.1}><div className="h-full border border-white/12 bg-midnight p-7">
            <p className="text-[11px] tracking-[0.3em] uppercase text-champagne">Your next frontier</p>
            <p className="font-serif text-2xl text-ivory mt-4 leading-snug">{sorted[sorted.length - 1].label}, gently.</p>
            <p className="text-silver text-sm mt-3 leading-relaxed font-light">Begin with that pillar’s exercise this week — one small practice, kept daily, changes more than a dramatic overhaul abandoned by Friday.</p>
            <a href={`#/pillar/${sorted[sorted.length - 1].pillar}`} className="inline-flex items-center gap-2 mt-5 text-[11px] tracking-[0.28em] uppercase text-gold hover:text-champagne">Enter {sorted[sorted.length - 1].label} <ArrowRight size={13} /></a>
          </div></Reveal>
        </div>

        <Reveal><div className="flex flex-wrap gap-4 mt-10">
          <GoldButton href="#/challenge">Take the 30-Day Challenge <ArrowRight size={14} /></GoldButton>
          <GoldButton outline onClick={reset}><RotateCcw size={14} /> Retake Assessment</GoldButton>
        </div></Reveal>
      </div>
    )
  }

  const current = flat[step]
  const qIndex = current.qs.indexOf(current.q)
  const key = `${current.pillar}-${qIndex}`

  return (
    <div className="pt-32 pb-24 max-w-3xl mx-auto px-5 lg:px-8">
      <Reveal><Eyebrow><Compass size={14} className="inline mr-1" /> The Personality Assessment</Eyebrow></Reveal>
      <Reveal delay={0.1}><h1 className="font-display text-4xl sm:text-5xl text-ivory mt-5">Seven dimensions, <span className="italic text-gold font-serif">honestly answered</span></h1></Reveal>
      <p className="text-silver mt-4 font-light leading-relaxed">Answer for the man you are on an ordinary Tuesday — not the man you perform on good days. {TOTAL} questions; two minutes.</p>

      <div className="mt-10 mb-3 flex justify-between text-[11px] tracking-[0.25em] uppercase text-stonewarm"><span>Question {step + 1} of {TOTAL}</span><span className="text-gold">{answered} answered</span></div>
      <div className="h-1.5 bg-charcoal rounded-full overflow-hidden"><motion.div className="h-full bg-gold" animate={{ width: `${((step + 1) / TOTAL) * 100}%` }} transition={{ duration: 0.6 }} /></div>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.4 }} className="border border-gold/20 bg-midnight p-8 sm:p-10 mt-8">
          <p className="text-[11px] tracking-[0.35em] uppercase text-gold">{current.label}</p>
          <p className="font-serif text-2xl sm:text-[28px] text-ivory leading-snug mt-4">{current.q}</p>
          <div className="grid grid-cols-5 gap-2 mt-9" role="radiogroup" aria-label={current.q}>
            {SCALE.map((label, i) => {
              const v = i + 1, active = answers[key] === v
              return (
                <button key={label} role="radio" aria-checked={active} onClick={() => setAnswer(key, v)}
                  className={`py-3.5 px-1 border text-center transition-all ${active ? 'bg-gold text-obsidian border-gold' : 'border-white/15 text-silver hover:border-gold/60 hover:text-champagne'}`}>
                  <span className={`block font-display text-lg ${active ? '' : 'text-gold'}`}>{v}</span>
                  <span className="block text-[9px] tracking-[0.12em] uppercase mt-1 leading-tight">{label}</span>
                </button>
              )
            })}
          </div>
          <div className="flex justify-between items-center mt-9">
            <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} className="inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-silver hover:text-gold disabled:opacity-30"><ArrowLeft size={14} /> Back</button>
            {step < TOTAL - 1 ? (
              <button onClick={() => answers[key] && setStep(step + 1)} disabled={!answers[key]} className="inline-flex items-center gap-2 bg-gold text-obsidian px-6 py-3 text-[11px] tracking-[0.25em] uppercase font-semibold hover:bg-champagne disabled:opacity-40 transition-all">Continue <ArrowRight size={14} /></button>
            ) : (
              <button onClick={() => complete && setStep(TOTAL)} disabled={!complete} className="inline-flex items-center gap-2 bg-gold text-obsidian px-6 py-3 text-[11px] tracking-[0.25em] uppercase font-semibold hover:bg-champagne disabled:opacity-40 transition-all">See My Snapshot <ArrowRight size={14} /></button>
            )}
          </div>
          {!answers[key] && step > 0 && <p className="text-xs text-stonewarm mt-4 text-right">Choose the honest answer to continue.</p>}
        </motion.div>
      </AnimatePresence>

      {complete && step < TOTAL && (
        <button onClick={() => setStep(TOTAL)} className="mt-5 text-[11px] tracking-[0.25em] uppercase text-gold hover:text-champagne">All answered — view my snapshot now →</button>
      )}
      <p className="text-sm text-stonewarm mt-8 font-light leading-relaxed">Progress saves automatically in this browser; you may leave and return. Pressing back never loses an answer.</p>
    </div>
  )
}
