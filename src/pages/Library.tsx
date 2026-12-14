import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, BookOpen, Check, Bookmark, X, LibraryBig } from 'lucide-react'
import { BOOKS, IMAGES } from '../data/content'
import { Reveal, Eyebrow } from '../components/ui'
import { useLocalStorage } from '../hooks/useLocalStorage'

type Status = 'want' | 'reading' | 'finished'
const CATS = ['All', ...Array.from(new Set(BOOKS.map(b => b.category)))]

export default function Library() {
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState<string | null>(null)
  const [statuses, setStatuses] = useLocalStorage<Record<string, Status>>('books', {})

  const filtered = useMemo(() => BOOKS.filter(b =>
    (cat === 'All' || b.category === cat) &&
    (`${b.title} ${b.author} ${b.category}`.toLowerCase().includes(query.toLowerCase()))
  ), [query, cat])

  const finished = Object.values(statuses).filter(s => s === 'finished').length
  const selected = BOOKS.find(b => b.title === open)

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-5 lg:px-8">
      <Reveal><Eyebrow><LibraryBig size={14} className="inline mr-1" /> The Gentleman’s Library</Eyebrow></Reveal>
      <Reveal delay={0.1}><h1 className="font-display text-5xl sm:text-6xl text-ivory mt-5">A mind, <span className="italic text-gold font-serif">well shelved</span></h1></Reveal>
      <Reveal delay={0.2}><p className="text-silver max-w-2xl mt-5 leading-relaxed font-light">Twelve works — philosophy, psychology, literature, poetry and communication. Literature builds empathy, imagination and an understanding of human nature that no summary can supply. Read slowly; keep a pencil nearby.</p></Reveal>

      <div className="mt-10 flex flex-col md:flex-row gap-4 md:items-center">
        <label className="flex items-center gap-3 border border-white/15 bg-midnight px-4 py-3 flex-1 max-w-md focus-within:border-gold/60 transition-colors">
          <Search size={17} className="text-gold flex-none" />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search title, author, subject…" className="bg-transparent outline-none text-ivory placeholder:text-stonewarm w-full text-sm" aria-label="Search the library" />
          {query && <button onClick={() => setQuery('')} aria-label="Clear search"><X size={15} className="text-silver" /></button>}
        </label>
        <div className="flex flex-wrap gap-2">
          {CATS.map(c => (
            <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 text-[11px] tracking-[0.2em] uppercase border transition-all ${cat === c ? 'bg-gold text-obsidian border-gold font-semibold' : 'border-white/15 text-silver hover:border-gold/50 hover:text-champagne'}`}>{c}</button>
          ))}
        </div>
        <p className="text-[11px] tracking-[0.25em] uppercase text-stonewarm md:ml-auto">{finished} finished · {filtered.length} shown</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-10">
        {filtered.map((b, i) => (
          <Reveal key={b.title} delay={(i % 4) * 0.07}>
            <article className="group h-full border border-white/10 bg-midnight hover:border-gold/40 transition-colors flex flex-col">
              {/* designed cover */}
              <button onClick={() => setOpen(b.title)} className="relative h-52 overflow-hidden text-left" aria-label={`About ${b.title}`}>
                <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-[#2b2118] to-obsidian" />
                <div className="absolute inset-3 border border-gold/35 group-hover:border-gold/70 transition-colors" />
                <div className="relative h-full flex flex-col justify-between p-6 pl-8">
                  <p className="text-[9px] tracking-[0.4em] uppercase text-gold">{b.category} · № {String(b.order).padStart(2, '0')}</p>
                  <div>
                    <h3 className="font-display text-[22px] leading-tight text-ivory">{b.title}</h3>
                    <p className="font-serif italic text-champagne mt-1.5">{b.author}</p>
                  </div>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-stonewarm">{b.difficulty} read</p>
                </div>
                <span className="absolute right-4 top-4 text-gold/0 group-hover:text-gold transition-colors text-[10px] tracking-[0.25em] uppercase">Open →</span>
              </button>
              <div className="p-5 flex flex-col flex-1">
                <p className="text-sm text-silver leading-relaxed font-light flex-1">{b.why}</p>
                <div className="flex gap-2 mt-5" role="group" aria-label={`Reading status for ${b.title}`}>
                  {(['want', 'reading', 'finished'] as Status[]).map(s => (
                    <button key={s} onClick={() => setStatuses({ ...statuses, [b.title]: s })}
                      className={`flex-1 py-2 text-[10px] tracking-[0.15em] uppercase border transition-all inline-flex items-center justify-center gap-1 ${statuses[b.title] === s ? 'bg-gold text-obsidian border-gold font-semibold' : 'border-white/15 text-silver hover:border-gold/50 hover:text-champagne'}`}>
                      {s === 'finished' && <Check size={11} />}{s === 'reading' && <BookOpen size={11} />}{s === 'want' && <Bookmark size={11} />}
                      {s === 'want' ? 'Want' : s === 'reading' ? 'Reading' : 'Finished'}
                    </button>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
        {filtered.length === 0 && (
          <div className="sm:col-span-2 lg:col-span-4 border border-dashed border-gold/30 p-14 text-center">
            <p className="font-serif text-2xl text-champagne">No volume answers to “{query}”.</p>
            <p className="text-silver text-sm mt-2 font-light">Try an author — Aurelius, Austen, Rilke — or clear the subject filter.</p>
            <button onClick={() => { setQuery(''); setCat('All') }} className="mt-5 text-[11px] tracking-[0.3em] uppercase text-gold border border-gold/50 px-5 py-2.5 hover:bg-gold hover:text-obsidian transition-all">Browse the whole library</button>
          </div>
        )}
      </div>

      <Reveal>
        <div className="mt-16 grid md:grid-cols-2 gap-6 items-stretch">
          <div className="relative overflow-hidden min-h-[260px]">
            <img src={IMAGES.shelves} alt="Shelves of a great library" className="absolute inset-0 w-full h-full object-cover img-cinematic" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian/85 to-transparent" />
            <p className="relative p-8 font-serif italic text-2xl text-ivory max-w-sm leading-snug">“A reader lives a thousand lives before he dies. The man who never reads lives only one.”</p>
          </div>
          <div className="border border-gold/20 bg-midnight p-8">
            <p className="text-[11px] tracking-[0.3em] uppercase text-gold">How to read like a gentleman</p>
            <ul className="mt-5 space-y-3 text-[15px] text-ivory/85 leading-relaxed">
              <li><span className="text-gold">1.</span> Twenty minutes daily beats heroic weekends abandoned by February.</li>
              <li><span className="text-gold">2.</span> Keep a commonplace book — copy the lines that strike you.</li>
              <li><span className="text-gold">3.</span> Read in the suggested order; woven together, these twelve build one education.</li>
              <li><span className="text-gold">4.</span> Discuss what you read. Ideas kept private stay decorative.</li>
            </ul>
          </div>
        </div>
      </Reveal>

      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm grid place-items-center p-4" onClick={() => setOpen(null)}>
            <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} onClick={e => e.stopPropagation()}
              className="bg-midnight border border-gold/30 max-w-lg w-full p-8 relative max-h-[88vh] overflow-y-auto">
              <button onClick={() => setOpen(null)} className="absolute top-4 right-4 text-silver hover:text-gold" aria-label="Close"><X size={20} /></button>
              <p className="text-[10px] tracking-[0.35em] uppercase text-gold">{selected.category} · Suggested № {selected.order} · {selected.difficulty}</p>
              <h3 className="font-display text-3xl text-ivory mt-3">{selected.title}</h3>
              <p className="font-serif italic text-champagne text-xl mt-1">{selected.author}</p>
              <div className="hairline my-6" />
              <p className="text-silver leading-relaxed font-light">{selected.why}</p>
              <p className="mt-5"><span className="text-[11px] tracking-[0.25em] uppercase text-gold">The lesson to carry</span><span className="block font-serif text-xl text-ivory mt-2 leading-snug">“{selected.lesson}”</span></p>
              <div className="flex gap-2 mt-7">
                {(['want', 'reading', 'finished'] as Status[]).map(s => (
                  <button key={s} onClick={() => setStatuses({ ...statuses, [selected.title]: s })}
                    className={`flex-1 py-2.5 text-[11px] tracking-[0.18em] uppercase border transition-all ${statuses[selected.title] === s ? 'bg-gold text-obsidian border-gold font-semibold' : 'border-white/20 text-silver hover:border-gold/50'}`}>
                    {s === 'want' ? 'Want to read' : s === 'reading' ? 'Reading' : 'Finished'}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
