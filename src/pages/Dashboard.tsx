import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Feather, Plus, Trash2, Pencil, Check, X, BookOpen, CalendarCheck, Sparkles, Quote } from 'lucide-react'
import { PILLARS, BOOKS, JOURNAL_PROMPTS, DEFAULT_CODE, ASSESSMENT } from '../data/content'
import { Reveal, Eyebrow, ProgressRing, GoldButton } from '../components/ui'
import { useLocalStorage } from '../hooks/useLocalStorage'

interface Entry { id: string; date: string; title: string; body: string; tag: string }

export default function Dashboard() {
  const [challenge] = useLocalStorage<number[]>('challenge', [])
  const [books] = useLocalStorage<Record<string, string>>('books', {})
  const [practice] = useLocalStorage<Record<string, number>>('practice', {})
  const [answers] = useLocalStorage<Record<string, number>>('assessment', {})
  const [daily] = useLocalStorage<string[]>(`daily-${new Date().toDateString()}`, [])
  const [code, setCode] = useLocalStorage<string[]>('code', DEFAULT_CODE)
  const [entries, setEntries] = useLocalStorage<Entry[]>('journal', [])
  const [editingCode, setEditingCode] = useState<string | null>(null)
  const [codeDraft, setCodeDraft] = useState('')
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [tag, setTag] = useState('Reflection')
  const [editId, setEditId] = useState<string | null>(null)

  const finishedBooks = Object.values(books).filter(s => s === 'finished').length
  const readingBooks = Object.values(books).filter(s => s === 'reading').length
  const totalPractice = PILLARS.reduce((n, p) => n + (practice[p.id] ?? 0), 0)

  const pillarScore = (pid: string) => {
    const a = ASSESSMENT.find(x => x.pillar === pid)!
    const vals = a.qs.map((_, i) => answers[`${pid}-${i}`] ?? 0)
    if (vals.every(v => v === 0)) return null
    return Math.round((vals.reduce((s, v) => s + v, 0) / (a.qs.length * 5)) * 100)
  }

  const submitEntry = () => {
    if (!body.trim()) return
    const now = new Date()
    if (editId) {
      setEntries(entries.map(e => e.id === editId ? { ...e, title: title || 'Untitled reflection', body, tag } : e))
      setEditId(null)
    } else {
      setEntries([{ id: `${Date.now()}`, date: now.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }), title: title || 'Untitled reflection', body, tag }, ...entries])
    }
    setTitle(''); setBody('')
  }
  const startEdit = (e: Entry) => { setEditId(e.id); setTitle(e.title); setBody(e.body); setTag(e.tag); window.scrollTo({ top: document.body.scrollHeight - 1000, behavior: 'smooth' }) }
  const saveCodeLine = (i: number) => { if (codeDraft.trim()) setCode(code.map((c, ci) => ci === i ? codeDraft.trim() : c)); setEditingCode(null) }

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-5 lg:px-8">
      <Reveal><Eyebrow>My Development · Private Dashboard</Eyebrow></Reveal>
      <Reveal delay={0.1}><h1 className="font-display text-5xl sm:text-6xl text-ivory mt-5">The man, <span className="italic text-gold font-serif">in progress</span></h1></Reveal>
      <Reveal delay={0.15}><p className="text-silver max-w-2xl mt-5 leading-relaxed font-light">Everything here is kept only in this browser — no account, no audience. Assessment rings appear once you have answered; practice days accumulate as you mark them on each pillar.</p></Reveal>

      {/* rings row */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mt-12">
        <div className="border border-gold/25 bg-midnight p-5 grid place-items-center"><ProgressRing value={(challenge.length / 30) * 100} size={92} label="30-Day Challenge" sub={`${challenge.length}/30 kept`} /></div>
        <div className="border border-white/10 bg-midnight p-5 grid place-items-center"><ProgressRing value={(finishedBooks / BOOKS.length) * 100} size={92} label="Library" sub={`${finishedBooks} finished · ${readingBooks} reading`} /></div>
        <div className="border border-white/10 bg-midnight p-5 grid place-items-center"><ProgressRing value={Math.min(100, totalPractice * 10)} size={92} label="Pillar Practice" sub={`${totalPractice} days marked`} /></div>
        <div className="border border-white/10 bg-midnight p-5 grid place-items-center"><ProgressRing value={(daily.length / 18) * 100} size={92} label="Today’s Rituals" sub={`${daily.length}/18 kept`} /></div>
        <div className="border border-white/10 bg-midnight p-5 grid place-items-center col-span-2 xl:col-span-2">
          <p className="font-serif italic text-champagne text-lg leading-snug text-center max-w-xs">“{JOURNAL_PROMPTS[new Date().getDate() % JOURNAL_PROMPTS.length]}”</p>
          <p className="text-[10px] tracking-[0.3em] uppercase text-stonewarm mt-3">Today’s journal prompt</p>
        </div>
      </div>

      {/* pillar progress */}
      <Reveal>
        <h2 className="font-display text-3xl text-ivory mt-14 mb-5">The Seven Pillars — <span className="italic text-gold font-serif">your ground so far</span></h2>
      </Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {PILLARS.map(p => {
          const sc = pillarScore(p.id)
          const prac = practice[p.id] ?? 0
          return (
            <a key={p.id} href={`#/pillar/${p.id}`} className="group border border-white/10 bg-midnight hover:border-gold/40 p-5 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div><p className="font-display text-gold tracking-widest">{p.numeral}</p><h3 className="font-serif text-xl text-ivory group-hover:text-champagne mt-1 leading-tight">{p.title}</h3></div>
                <span className="text-[10px] tracking-[0.2em] uppercase text-stonewarm whitespace-nowrap mt-1">{prac} practice day{prac === 1 ? '' : 's'}</span>
              </div>
              {sc !== null ? (
                <div className="mt-4"><div className="h-1.5 bg-charcoal rounded-full overflow-hidden"><motion.div className="h-full bg-gold" initial={{ width: 0 }} whileInView={{ width: `${sc}%` }} viewport={{ once: true }} transition={{ duration: 1 }} /></div><p className="text-xs text-silver mt-2">Assessment: <span className="text-gold font-display text-sm">{sc}%</span></p></div>
              ) : (
                <p className="text-xs text-stonewarm mt-4 font-light">Not yet assessed — <span className="text-gold">take the assessment</span> or practise to begin.</p>
              )}
            </a>
          )
        })}
        <a href="#/assessment" className="border border-dashed border-gold/40 hover:border-gold p-5 grid place-items-center text-center transition-colors">
          <span><Sparkles className="mx-auto text-gold" size={22} /><span className="block font-serif text-lg text-champagne mt-2">Assess · Journal · Challenge</span><span className="block text-xs text-silver mt-1 font-light">Every ring here fills from real practice elsewhere in the house.</span></span>
        </a>
      </div>

      <div className="grid lg:grid-cols-[1fr_430px] gap-8 mt-16 items-start">
        {/* journal */}
        <section>
          <Reveal><Eyebrow><Feather size={14} className="inline mr-1" /> My Journal</Eyebrow></Reveal>
          <h2 className="font-display text-3xl text-ivory mt-3 mb-6">Letters to a future self</h2>
          <div className="border border-gold/25 bg-midnight p-6 sm:p-7">
            <div className="grid sm:grid-cols-[1fr_170px] gap-3">
              <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title — e.g. A conversation worth keeping" className="bg-obsidian border border-white/12 px-4 py-3 text-ivory placeholder:text-stonewarm text-sm outline-none focus:border-gold/60" aria-label="Journal title" />
              <select value={tag} onChange={e => setTag(e.target.value)} className="bg-obsidian border border-white/12 px-3 py-3 text-ivory text-sm outline-none focus:border-gold/60" aria-label="Entry type">
                {['Reflection', 'Conversation', 'Achievement', 'Mistake & Lesson', 'Gratitude', 'Romantic Idea', 'Intention'].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <p className="text-xs text-stonewarm mt-3 font-light">Prompt: <button onClick={() => setBody(JOURNAL_PROMPTS[new Date().getDate() % JOURNAL_PROMPTS.length] + '\n\n')} className="text-gold hover:text-champagne underline decoration-gold/40 underline-offset-4">“{JOURNAL_PROMPTS[new Date().getDate() % JOURNAL_PROMPTS.length]}”</button></p>
            <textarea value={body} onChange={e => setBody(e.target.value)} rows={5} placeholder="What did you learn? What surprised you? Write the honest paragraph…" className="w-full bg-obsidian border border-white/12 px-4 py-3 text-ivory placeholder:text-stonewarm text-[15px] leading-relaxed outline-none focus:border-gold/60 mt-3 resize-y" aria-label="Journal entry" />
            <div className="flex flex-wrap gap-3 mt-4">
              <button onClick={submitEntry} disabled={!body.trim()} className="inline-flex items-center gap-2 bg-gold text-obsidian px-6 py-3 text-[11px] tracking-[0.25em] uppercase font-semibold hover:bg-champagne disabled:opacity-40 transition-all"><Plus size={14} /> {editId ? 'Save Revisions' : 'Keep This Entry'}</button>
              {editId && <button onClick={() => { setEditId(null); setTitle(''); setBody('') }} className="inline-flex items-center gap-2 border border-white/20 text-silver px-6 py-3 text-[11px] tracking-[0.25em] uppercase hover:border-gold/50 transition-all"><X size={14} /> Cancel edit</button>}
            </div>
          </div>

          <div className="space-y-4 mt-6">
            <AnimatePresence initial={false}>
              {entries.map(e => (
                <motion.article key={e.id} layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="border border-white/10 bg-midnight p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] tracking-[0.28em] uppercase text-gold">{e.tag} · {e.date}</p>
                      <h3 className="font-serif text-[22px] text-ivory mt-1.5 leading-tight">{e.title}</h3>
                    </div>
                    <div className="flex gap-2 flex-none">
                      <button onClick={() => startEdit(e)} className="text-silver hover:text-gold p-1.5" aria-label={`Edit ${e.title}`}><Pencil size={15} /></button>
                      <button onClick={() => setEntries(entries.filter(x => x.id !== e.id))} className="text-silver hover:text-red-300 p-1.5" aria-label={`Delete ${e.title}`}><Trash2 size={15} /></button>
                    </div>
                  </div>
                  <p className="text-silver leading-relaxed mt-3 whitespace-pre-line font-light text-[15px]">{e.body}</p>
                </motion.article>
              ))}
            </AnimatePresence>
            {entries.length === 0 && (
              <div className="border border-dashed border-gold/30 p-10 text-center">
                <BookOpen className="mx-auto text-gold" size={26} />
                <p className="font-serif text-xl text-champagne mt-3">Your first page is blank — as it should be.</p>
                <p className="text-sm text-silver mt-2 font-light">Record one interesting conversation, one mistake honestly faced, or one small kept promise. Begin anywhere.</p>
              </div>
            )}
          </div>
        </section>

        {/* my code */}
        <aside>
          <Reveal><Eyebrow><Quote size={14} className="inline mr-1" /> My Code</Eyebrow></Reveal>
          <h2 className="font-display text-3xl text-ivory mt-3 mb-6">The Gentleman’s Code</h2>
          <div className="border border-gold/30 bg-gradient-to-b from-charcoal/70 to-midnight p-6 sm:p-7 lg:sticky lg:top-24">
            <p className="font-serif italic text-champagne leading-relaxed">Ten principles, in your own words. Click any line to rewrite it — the code should sound like you on your best day.</p>
            <ol className="mt-6 space-y-2">
              {code.map((line, i) => (
                <li key={i}>
                  {editingCode === `${i}` ? (
                    <div className="flex gap-2 items-start">
                      <span className="font-display text-gold mt-2.5">{i + 1}.</span>
                      <textarea autoFocus value={codeDraft} onChange={ev => setCodeDraft(ev.target.value)} rows={2} className="flex-1 bg-obsidian border border-gold/50 px-3 py-2 text-ivory text-sm outline-none resize-none" aria-label={`Code line ${i + 1}`} />
                      <button onClick={() => saveCodeLine(i)} className="text-gold p-2" aria-label="Save line"><Check size={17} /></button>
                      <button onClick={() => setEditingCode(null)} className="text-silver p-2" aria-label="Cancel"><X size={17} /></button>
                    </div>
                  ) : (
                    <button onClick={() => { setEditingCode(`${i}`); setCodeDraft(line) }} className="w-full text-left flex gap-3 px-2 py-2 rounded hover:bg-white/5 group transition-colors" aria-label={`Edit principle ${i + 1}`}>
                      <span className="font-display text-gold flex-none">{i + 1}.</span>
                      <span className="font-serif text-[17px] text-ivory/90 leading-snug flex-1">{line}</span>
                      <Pencil size={13} className="text-stonewarm opacity-0 group-hover:opacity-100 flex-none mt-1.5 transition-opacity" />
                    </button>
                  )}
                </li>
              ))}
            </ol>
            <div className="hairline my-6" />
            <div className="flex flex-wrap gap-3">
              <GoldButton outline onClick={() => setCode(DEFAULT_CODE)}>Restore the Starter Code</GoldButton>
              <a href="#/challenge" className="inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-gold hover:text-champagne px-2 py-3"><CalendarCheck size={14} /> Challenge progress</a>
            </div>
            <p className="text-xs text-stonewarm mt-5 leading-relaxed font-light">Day 30 of the challenge asks you to write this code from scratch. Revise it quarterly — character is edited, not declared.</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
