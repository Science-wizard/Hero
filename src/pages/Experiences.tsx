import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, Heart, Shirt, Telescope, Shuffle, Check, Sparkles, ArrowRight, RotateCcw } from 'lucide-react'
import { CONVERSATIONS, MIRROR, OUTFITS, STYLE_IDENTITIES, OBSERVATORY, IMAGES } from '../data/content'
import { Reveal, Eyebrow, Bar, GoldButton } from '../components/ui'

const TABS = [
  { id: 'conversation', label: 'Conversation Room', icon: MessageCircle },
  { id: 'mirror', label: 'Emotional Mirror', icon: Heart },
  { id: 'style', label: 'Style Studio', icon: Shirt },
  { id: 'observatory', label: 'Observatory', icon: Telescope },
] as const
type TabId = typeof TABS[number]['id']

export default function Experiences({ initialTab }: { initialTab?: string }) {
  const valid = TABS.some(t => t.id === initialTab)
  const [tab, setTab] = useState<TabId>(valid ? (initialTab as TabId) : 'conversation')
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-5 lg:px-8">
      <Reveal><Eyebrow>The Atelier · Interactive Experiences</Eyebrow></Reveal>
      <Reveal delay={0.1}><h1 className="font-display text-5xl sm:text-6xl text-ivory mt-5">Practise here, <span className="italic text-gold font-serif">before the room</span></h1></Reveal>
      <Reveal delay={0.15}><p className="text-silver max-w-2xl mt-5 leading-relaxed font-light">Four small practice rooms. In each, your choices receive honest feedback — curiosity, respect and clarity scored kindly but truthfully.</p></Reveal>

      <div className="flex flex-wrap gap-2 mt-10" role="tablist" aria-label="Practice rooms">
        {TABS.map(t => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
            className={`inline-flex items-center gap-2 px-5 py-3 text-[11px] tracking-[0.22em] uppercase border transition-all ${tab === t.id ? 'bg-gold text-obsidian border-gold font-semibold' : 'border-white/15 text-silver hover:border-gold/50 hover:text-champagne'}`}>
            <t.icon size={15} /> {t.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
          {tab === 'conversation' && <ConversationRoom />}
          {tab === 'mirror' && <EmotionalMirror />}
          {tab === 'style' && <StyleStudio />}
          {tab === 'observatory' && <Observatory />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function ConversationRoom() {
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [tally, setTally] = useState({ c: 0, r: 0, cl: 0, n: 0 })
  const s = CONVERSATIONS[idx]
  const done = idx >= CONVERSATIONS.length

  const choose = (i: number, ch: (typeof sCHOICES)[number]) => {
    if (picked !== null) return
    setPicked(i)
    setTally(t => ({ c: t.c + ch.curiosity, r: t.r + ch.respect, cl: t.cl + ch.clarity, n: t.n + 1 }))
  }
  const sCHOICES = s.choices
  const next = () => { setPicked(null); setIdx(idx + 1) }

  if (done) {
    const avg = (k: 'c' | 'r' | 'cl') => Math.round((tally[k] / (tally.n * 5)) * 100)
    return (
      <div className="mt-10 border border-gold/25 bg-midnight p-8 sm:p-12 max-w-3xl mx-auto text-center">
        <p className="font-display text-gold text-3xl">✦</p>
        <h3 className="font-display text-3xl text-ivory mt-3">The room remembers you well</h3>
        <p className="text-silver mt-3 font-light">Across {tally.n} conversations: the pattern of your social instinct, scored as a good host would feel it.</p>
        <div className="space-y-5 mt-8 text-left max-w-md mx-auto">
          <Bar value={Math.round(avg('c') / 20)} label={`Curiosity — ${avg('c')}%`} />
          <Bar value={Math.round(avg('r') / 20)} label={`Respect — ${avg('r')}%`} />
          <Bar value={Math.round(avg('cl') / 20)} label={`Clarity — ${avg('cl')}%`} />
        </div>
        <p className="font-serif italic text-champagne text-xl mt-8">Interest in the other person, expressed clearly and kindly — that is the whole art.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <GoldButton onClick={() => { setIdx(0); setPicked(null); setTally({ c: 0, r: 0, cl: 0, n: 0 }) }}><RotateCcw size={14} /> Practise Again</GoldButton>
          <GoldButton outline href="#/pillar/social">Study Pillar V — Social Charisma</GoldButton>
        </div>
      </div>
    )
  }

  return (
    <div className="mt-10 grid lg:grid-cols-[1fr_420px] gap-6 items-start">
      <div>
        <div className="flex items-center gap-4 text-[11px] tracking-[0.25em] uppercase text-stonewarm">
          <span>Conversation {idx + 1} of {CONVERSATIONS.length}</span><span className="h-px flex-1 bg-gold/20" />
          <span className="text-gold">Score so far — C {tally.n ? Math.round((tally.c / (tally.n * 5)) * 100) : 0}% · R {tally.n ? Math.round((tally.r / (tally.n * 5)) * 100) : 0}%</span>
        </div>
        <div className="border border-gold/20 bg-midnight p-8 mt-5">
          <p className="font-serif italic text-champagne text-xl">{s.setting}</p>
          <h3 className="font-display text-3xl text-ivory mt-2">{s.title}</h3>
          <p className="text-silver mt-3 font-light">{s.prompt}</p>
          <div className="space-y-3 mt-7">
            {s.choices.map((ch, i) => (
              <button key={i} onClick={() => choose(i, ch)} disabled={picked !== null}
                className={`w-full text-left border px-5 py-4 transition-all ${picked === i ? 'border-gold bg-gold/10 text-ivory' : picked !== null ? 'border-white/10 text-stonewarm' : 'border-white/15 text-ivory/90 hover:border-gold/60 hover:bg-charcoal/60'}`}>
                <span className="flex gap-3"><span className="font-display text-gold flex-none">{['A', 'B', 'C'][i]}.</span><span className="leading-relaxed">“{ch.text}”</span>{picked === i && <Check size={16} className="text-gold ml-auto flex-none mt-1" />}</span>
              </button>
            ))}
          </div>
          <AnimatePresence>
            {picked !== null && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-7 border border-gold/25 bg-obsidian p-6">
                <div className="grid sm:grid-cols-3 gap-5">
                  <Bar value={s.choices[picked].curiosity} label="Curiosity" />
                  <Bar value={s.choices[picked].respect} label="Respect" />
                  <Bar value={s.choices[picked].clarity} label="Clarity" />
                </div>
                <p className="font-serif text-lg text-champagne leading-relaxed mt-5">{s.choices[picked].feedback}</p>
                <button onClick={next} className="mt-6 inline-flex items-center gap-2 bg-gold text-obsidian px-6 py-3 text-[11px] tracking-[0.25em] uppercase font-semibold hover:bg-champagne transition-colors">{idx === CONVERSATIONS.length - 1 ? 'See My Social Pattern' : 'Next Conversation'} <ArrowRight size={14} /></button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <aside className="relative overflow-hidden border border-white/10 min-h-[320px] hidden lg:block">
        <img src={IMAGES.cafe} alt="A warm conversation over coffee" className="absolute inset-0 w-full h-full object-cover img-cinematic" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/95 via-obsidian/30 to-transparent" />
        <p className="absolute bottom-0 p-7 font-serif italic text-xl text-ivory leading-snug">“Instead of ‘What do you do?’ — ask what someone has been genuinely interested in lately. Then explore.”</p>
      </aside>
    </div>
  )
}

function EmotionalMirror() {
  const [revealed, setRevealed] = useState<number[]>([])
  const [open, setOpen] = useState(0)
  return (
    <div className="mt-10 max-w-4xl">
      <p className="text-silver font-light leading-relaxed">Five charged moments. Before revealing, picture your own first impulse — honestly. Then compare the two roads.</p>
      <div className="space-y-4 mt-7">
        {MIRROR.map((m, i) => (
          <div key={m.title} className="border border-white/12 bg-midnight">
            <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center gap-5 px-6 py-5 text-left hover:bg-charcoal/50 transition-colors" aria-expanded={open === i}>
              <span className="font-display text-gold text-lg flex-none">0{i + 1}</span>
              <span className="font-serif text-[22px] text-ivory flex-1">{m.title}</span>
              <span className={`text-[10px] tracking-[0.2em] uppercase flex-none ${revealed.includes(i) ? 'text-gold' : 'text-stonewarm'}`}>{revealed.includes(i) ? 'Examined ✦' : 'Tap to examine'}</span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <div className="px-6 pb-7 grid md:grid-cols-2 gap-4">
                    <div className="border border-red-900/40 bg-obsidian p-5">
                      <p className="text-[10px] tracking-[0.3em] uppercase text-red-300/80">The impulsive response</p>
                      <p className="text-ivory/85 leading-relaxed mt-3 font-light">{m.impulsive}</p>
                    </div>
                    <div className="border border-gold/35 bg-obsidian p-5">
                      <p className="text-[10px] tracking-[0.3em] uppercase text-gold">The mature response</p>
                      <p className="text-ivory leading-relaxed mt-3">{m.mature}</p>
                    </div>
                    <p className="md:col-span-2 font-serif italic text-lg text-champagne leading-relaxed border-t border-gold/15 pt-4">{m.why}</p>
                    {!revealed.includes(i) && <button onClick={() => setRevealed([...revealed, i])} className="md:col-span-2 justify-self-start text-[11px] tracking-[0.25em] uppercase text-gold border border-gold/50 px-5 py-2.5 hover:bg-gold hover:text-obsidian transition-all">I have sat with this moment</button>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
      <p className="mt-8 text-sm text-stonewarm font-light">{revealed.length} of {MIRROR.length} moments examined. <a href="#/pillar/emotional" className="text-gold underline decoration-gold/40 underline-offset-4">Continue in Pillar IV</a></p>
    </div>
  )
}

function StyleStudio() {
  const cats = ['All', ...Array.from(new Set(OUTFITS.map(o => o.category)))]
  const [cat, setCat] = useState('All')
  const [identity, setIdentity] = useState(0)
  const list = OUTFITS.filter(o => cat === 'All' || o.category === cat)
  const idn = STYLE_IDENTITIES[identity]
  return (
    <div className="mt-10">
      {/* identities */}
      <div className="grid md:grid-cols-3 gap-5">
        {STYLE_IDENTITIES.map((s, i) => (
          <button key={s.name} onClick={() => setIdentity(i)} aria-pressed={identity === i} className={`text-left border transition-all ${identity === i ? 'border-gold' : 'border-white/10 hover:border-gold/40'}`}>
            <div className="h-44 overflow-hidden relative">
              <img src={s.image} alt={s.name} className={`w-full h-full object-cover img-cinematic transition-all duration-700 ${identity === i ? 'scale-105' : 'opacity-70'}`} loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight to-transparent" />
            </div>
            <div className="p-5 bg-midnight">
              <h3 className={`font-serif text-xl ${identity === i ? 'text-gold' : 'text-ivory'}`}>{s.name}</h3>
              <p className="text-sm text-silver mt-2 leading-relaxed font-light">{s.essence}</p>
            </div>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={identity} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="border border-gold/25 bg-midnight mt-5 px-6 py-5 flex flex-wrap items-center gap-x-8 gap-y-3">
          <p className="text-[11px] tracking-[0.3em] uppercase text-gold flex items-center gap-2"><Sparkles size={14} /> The {idn.name} wears</p>
          {idn.pieces.map(p => <span key={p} className="font-serif text-lg text-ivory">✦ {p}</span>)}
        </motion.div>
      </AnimatePresence>

      {/* wardrobe */}
      <div className="flex flex-wrap gap-2 mt-12 mb-6">
        {cats.map(c => <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 text-[11px] tracking-[0.2em] uppercase border transition-all ${cat === c ? 'bg-gold text-obsidian border-gold font-semibold' : 'border-white/15 text-silver hover:border-gold/50 hover:text-champagne'}`}>{c}</button>)}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {list.map((o, i) => (
          <motion.article key={o.name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 4) * 0.07 }} className="border border-white/10 bg-midnight hover:border-gold/40 transition-colors flex flex-col">
            <div className="h-44 overflow-hidden relative">
              <img src={o.image} alt={o.name} className="w-full h-full object-cover img-cinematic hover:scale-105 transition-transform duration-[1200ms]" loading="lazy" />
              <span className="absolute top-3 left-3 bg-obsidian/80 backdrop-blur px-3 py-1 text-[9px] tracking-[0.25em] uppercase text-gold border border-gold/30">{o.category}</span>
            </div>
            <div className="p-5 flex flex-col flex-1">
              <h3 className="font-serif text-xl text-ivory">{o.name}</h3>
              <ul className="mt-3 space-y-1.5 text-[13px] text-silver font-light flex-1">{o.pieces.map(p => <li key={p}>· {p}</li>)}</ul>
              <div className="flex gap-1.5 mt-4" aria-label="Colour palette">{o.palette.map(c => <span key={c} className="w-6 h-6 border border-white/20" style={{ background: c }} title={c} />)}</div>
              <p className="text-[12px] text-stonewarm mt-4 leading-relaxed"><span className="text-champagne/80">Fabric:</span> {o.fabric}<br /><span className="text-champagne/80">Footwear:</span> {o.footwear}</p>
              <p className="font-serif italic text-[15px] text-champagne/90 mt-3 leading-snug">{o.note}</p>
            </div>
          </motion.article>
        ))}
      </div>
      <p className="text-silver text-sm mt-8 font-light max-w-2xl">The Timeless Gentleman’s rule: buy fit and fabric, not fashion. Eight considered ensembles will out-dress eighty following trends.</p>
    </div>
  )
}

function Observatory() {
  const todayIdx = useMemo(() => new Date().getDate() % OBSERVATORY.length, [])
  const [idx, setIdx] = useState(todayIdx)
  const [known, setKnown] = useState(false)
  const t = OBSERVATORY[idx]
  return (
    <div className="mt-10 grid lg:grid-cols-[1fr_400px] gap-6 items-stretch">
      <div className="relative overflow-hidden border border-gold/20 min-h-[420px]">
        <img src={idx % 2 ? IMAGES.nebula : IMAGES.stars} alt="The night sky" className="absolute inset-0 w-full h-full object-cover img-cinematic" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/97 via-obsidian/55 to-transparent" />
        <div className="relative h-full flex flex-col justify-end p-8 sm:p-10">
          <p className="text-[11px] tracking-[0.35em] uppercase text-gold">{t.field} · {idx === todayIdx ? 'Today’s Question' : 'From the Observatory'}</p>
          <AnimatePresence mode="wait">
            <motion.div key={idx} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <h3 className="font-display text-3xl sm:text-4xl text-ivory leading-tight mt-3 text-balance">{t.q}</h3>
              {known && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-serif text-xl text-champagne leading-relaxed mt-5 max-w-xl">{t.seed}</motion.p>}
            </motion.div>
          </AnimatePresence>
          <div className="flex flex-wrap gap-3 mt-7">
            {!known
              ? <GoldButton onClick={() => setKnown(true)}>Consider an Answer</GoldButton>
              : <GoldButton outline onClick={() => { setKnown(false); setIdx(Math.floor(Math.random() * OBSERVATORY.length)) }}><Shuffle size={14} /> Another Question</GoldButton>}
          </div>
        </div>
      </div>
      <div className="space-y-3">
        {OBSERVATORY.map((o, i) => (
          <button key={o.q} onClick={() => { setIdx(i); setKnown(false) }} className={`w-full text-left border px-5 py-4 transition-all ${idx === i ? 'border-gold bg-charcoal' : 'border-white/10 bg-midnight hover:border-gold/40'}`}>
            <span className="text-[9px] tracking-[0.3em] uppercase text-gold">{o.field}</span>
            <span className="block font-serif text-[17px] text-ivory leading-snug mt-1">{o.q}</span>
          </button>
        ))}
        <p className="text-sm text-stonewarm font-light leading-relaxed px-1 pt-2">A new subject arrives with each date. Wonder, practised daily, is the seed of interesting conversation everywhere else.</p>
      </div>
    </div>
  )
}
