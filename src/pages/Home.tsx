import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowDown, BookOpen, CalendarCheck, Compass, Sparkles, Feather, MessageCircle, Shirt, HeartHandshake } from 'lucide-react'
import { PILLARS, IMAGES } from '../data/content'
import { Reveal, Eyebrow, GoldButton } from '../components/ui'

const VIRTUES = ['Composure', 'Integrity', 'Curiosity', 'Empathy', 'Courage', 'Elegance', 'Humility', 'Consistency', 'Thoughtfulness', 'Discipline']

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const yImg = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.25])

  return (
    <div>
      {/* ——— HERO ——— */}
      <section ref={heroRef} className="relative min-h-[100svh] flex items-end overflow-hidden">
        <motion.div style={{ y: yImg }} className="absolute inset-0">
          <img src={IMAGES.hero} alt="A man in a tailored navy suit fastening his jacket" className="w-full h-[115%] object-cover img-cinematic animate-slowzoom" style={{ objectPosition: '68% 42%' }} />
        </motion.div>
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/95 via-obsidian/68 to-obsidian/38" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-black/50" />
        <motion.div style={{ opacity }} className="relative max-w-7xl mx-auto px-5 lg:px-8 pb-28 pt-40 w-full">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }}>
            <Eyebrow>Est. MMXXVI · A Private Academy of Character</Eyebrow>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[13.5vw] sm:text-7xl lg:text-[104px] leading-[0.95] mt-6 text-ivory">
            THE<br /><span className="text-gold italic font-serif font-medium">Gentleman</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.9 }}
            className="font-serif text-2xl lg:text-[28px] text-champagne mt-5 max-w-xl">The Art of Becoming an Exceptional Man.</motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.1 }}
            className="text-silver max-w-lg mt-4 leading-relaxed font-light">
            Build a presence that speaks before you do. Develop a mind worth exploring, a character worth trusting, and a personality worth remembering.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.3 }} className="flex flex-wrap gap-4 mt-9">
            <GoldButton href="#/pillars">Explore the Seven Pillars <ArrowRight size={15} /></GoldButton>
            <GoldButton href="#/assessment" outline>Begin Your Transformation</GoldButton>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} className="mt-14 flex items-center gap-3 text-stonewarm">
            <span className="animate-flicker inline-block w-1.5 h-1.5 rounded-full bg-gold" />
            <span className="text-[10px] tracking-[0.35em] uppercase">Scroll — the library awaits</span>
            <ArrowDown size={14} className="animate-bounce" />
          </motion.div>
        </motion.div>
        <div className="absolute right-6 bottom-8 hidden lg:block [writing-mode:vertical-rl] text-[10px] tracking-[0.5em] uppercase text-ivory/40">
          Refine the appearance · Expand the mind · Strengthen the character · Deepen the heart
        </div>
      </section>

      {/* marquee */}
      <div className="border-y border-gold/15 bg-midnight py-4 overflow-hidden" aria-hidden="true">
        <div className="flex whitespace-nowrap animate-marquee w-max">
          {[...VIRTUES, ...VIRTUES].map((v, i) => (
            <span key={i} className="mx-8 font-serif italic text-lg text-champagne/70">{v} <span className="text-gold not-italic mx-2">✦</span></span>
          ))}
        </div>
      </div>

      {/* philosophy */}
      <section className="max-w-5xl mx-auto px-5 lg:px-8 py-28 text-center">
        <Reveal><Eyebrow>The Philosophy</Eyebrow></Reveal>
        <Reveal delay={0.1}>
          <p className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-snug text-ivory mt-8 text-balance">
            Masculinity is not a performance. Elegance is not an outfit. Charisma is not manipulation. Romance is not a strategy.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="font-serif italic text-2xl text-gold mt-6">They are expressions of a well-developed human being.</p>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="text-silver leading-relaxed max-w-2xl mx-auto mt-8 font-light">
            <span className="text-champagne font-medium">Become someone whose company is a privilege</span> — not someone who desperately seeks the privilege of being accepted. This is a private library, not a podium: seven pillars of practice, a reading room, a workshop and a journal, kept here for the man you are becoming.
          </p>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-gold/10 border border-gold/10 mt-16 text-left">
          {[['VII', 'Pillars of practice'], ['30', 'Days of challenge'], ['XII', 'Books in the library'], ['I', 'Personal code']].map(([n, l]) => (
            <div key={l} className="bg-obsidian p-6"><p className="font-display text-3xl text-gold">{n}</p><p className="text-[11px] tracking-[0.25em] uppercase text-stonewarm mt-2">{l}</p></div>
          ))}
        </div>
      </section>

      {/* seven pillars preview */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 pb-28">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div><Reveal><Eyebrow>The Architecture</Eyebrow></Reveal>
            <Reveal delay={0.1}><h2 className="font-display text-4xl sm:text-5xl text-ivory mt-4">The Seven <span className="italic text-gold font-serif">Pillars</span></h2></Reveal></div>
          <Reveal delay={0.2}><a href="#/pillars" className="text-[11px] tracking-[0.3em] uppercase text-gold hover:text-champagne inline-flex items-center gap-2">View the full architecture <ArrowRight size={14} /></a></Reveal>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PILLARS.slice(0, 6).map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.12}>
              <PillarTile pillar={p} tall={i === 0} />
            </Reveal>
          ))}
          <Reveal delay={0.1} className="sm:col-span-2 lg:col-span-3">
            <a href="#/pillar/character" className="group relative block overflow-hidden border border-gold/20 h-64 sm:h-72">
              <img src={IMAGES.mountain} alt="A solitary mountain peak in warm light" className="absolute inset-0 w-full h-full object-cover img-cinematic transition-transform duration-[1400ms] group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-r from-obsidian/92 via-obsidian/55 to-transparent" />
              <div className="relative h-full flex flex-col justify-center px-8 sm:px-12 max-w-xl">
                <p className="font-display text-gold text-lg tracking-widest">VII</p>
                <h3 className="font-display text-3xl sm:text-4xl text-ivory mt-2">Character &amp; Integrity</h3>
                <p className="font-serif italic text-champagne text-lg mt-2">The foundation of everything — without it, every other quality becomes performance.</p>
                <span className="mt-5 inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-gold">Enter the pillar <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" /></span>
              </div>
            </a>
          </Reveal>
        </div>
      </section>

      {/* quote interlude */}
      <section className="relative py-32 overflow-hidden">
        <img src={IMAGES.library} alt="A grand, dark library" className="absolute inset-0 w-full h-full object-cover img-cinematic" loading="lazy" />
        <div className="absolute inset-0 bg-obsidian/82" />
        <div className="relative max-w-4xl mx-auto px-5 text-center">
          <Reveal>
            <p className="text-gold text-4xl font-display">“</p>
            <p className="font-serif text-3xl sm:text-4xl leading-snug text-ivory text-balance">A gentleman is not defined by how impressively he commands a room, but by how gracefully he makes room for others.</p>
            <p className="mt-6 text-[11px] tracking-[0.35em] uppercase text-champagne/70">The central philosophy of this house</p>
          </Reveal>
        </div>
      </section>

      {/* practices */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-28">
        <Reveal><Eyebrow>Enter the Practice Rooms</Eyebrow></Reveal>
        <Reveal delay={0.1}><h2 className="font-display text-4xl sm:text-5xl text-ivory mt-4 mb-12">Learn it. <span className="italic text-gold font-serif">Practise it.</span> Keep it.</h2></Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { href: '#/assessment', icon: Compass, title: 'The Assessment', body: 'A developmental snapshot across all seven pillars — strengths first, frontiers next. Never a verdict.', img: IMAGES.chess },
            { href: '#/challenge', icon: CalendarCheck, title: '30-Day Challenge', body: 'One considered act per day, in four weekly movements toward the man you intend to be.', img: IMAGES.cityDusk },
            { href: '#/library', icon: BookOpen, title: 'The Library', body: 'Twelve works from Marcus Aurelius to Rilke, curated and annotated. Search, filter, track your reading.', img: IMAGES.reading },
            { href: '#/experiences', icon: Sparkles, title: 'The Atelier', body: 'The Conversation Room, the Emotional Mirror, the Style Studio and the Observatory — practice, here.', img: IMAGES.cafe },
            { href: '#/daily', icon: Feather, title: 'The Daily Gentleman', body: 'Turn philosophy into Tuesday: a morning, daytime and evening rhythm you can actually keep.', img: IMAGES.coffeeJournal },
            { href: '#/dashboard', icon: HeartHandshake, title: 'My Dashboard', body: 'Your rings, your journal, your code. Everything you save here remains, privately, in this browser.', img: IMAGES.writing },
            { href: '#/experiences?tab=mirror', icon: MessageCircle, title: 'The Emotional Mirror', body: 'Five charged moments, two ways to answer each. See the difference composure makes.', img: IMAGES.landscape },
            { href: '#/experiences?tab=style', icon: Shirt, title: 'The Style Studio', body: 'Eight ensembles from formal to traditional Indian — palettes, fabrics and the identities behind them.', img: IMAGES.atelier },
          ].map((c, i) => (
            <Reveal key={c.title} delay={(i % 4) * 0.08}>
              <a href={c.href} className="group block border border-white/8 bg-midnight hover:border-gold/40 transition-colors h-full">
                <div className="h-36 overflow-hidden relative">
                  <img src={c.img} alt="" className="w-full h-full object-cover img-cinematic transition-transform duration-[1200ms] group-hover:scale-105" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight to-transparent" />
                  <c.icon className="absolute bottom-3 left-4 text-gold" size={20} />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl text-ivory group-hover:text-champagne transition-colors">{c.title}</h3>
                  <p className="text-sm text-silver leading-relaxed mt-2 font-light">{c.body}</p>
                  <span className="inline-flex items-center gap-2 mt-4 text-[10px] tracking-[0.28em] uppercase text-gold">Enter <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" /></span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* final CTA */}
      <section className="relative py-32 overflow-hidden border-t border-gold/10">
        <img src={IMAGES.dinner} alt="A candlelit, elegant restaurant" className="absolute inset-0 w-full h-full object-cover img-cinematic" loading="lazy" />
        <div className="absolute inset-0 bg-obsidian/85" />
        <div className="relative max-w-3xl mx-auto px-5 text-center">
          <Reveal><p className="font-serif italic text-gold text-xl">“He treats people beautifully, even when there is nothing to gain from doing so.”</p></Reveal>
          <Reveal delay={0.15}><h2 className="font-display text-4xl sm:text-5xl text-ivory mt-5 leading-tight">Refine the appearance.<br />Expand the mind. Strengthen the character.<br /><span className="text-gold italic font-serif">Deepen the heart.</span></h2></Reveal>
          <Reveal delay={0.3}><div className="mt-10 flex flex-wrap justify-center gap-4">
            <GoldButton href="#/challenge">Begin the 30 Days <ArrowRight size={15} /></GoldButton>
            <GoldButton href="#/dashboard" outline>Write Your Code</GoldButton>
          </div></Reveal>
        </div>
      </section>
    </div>
  )
}

export function PillarTile({ pillar, tall }: { pillar: (typeof PILLARS)[number]; tall?: boolean }) {
  return (
    <a href={`#/pillar/${pillar.id}`} className="group relative block overflow-hidden border border-white/8 hover:border-gold/40 transition-colors">
      <div className={`${tall ? 'h-80' : 'h-64'} overflow-hidden`}>
        <img src={pillar.image} alt={pillar.title} className="w-full h-full object-cover img-cinematic transition-transform duration-[1400ms] group-hover:scale-105" loading="lazy" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/35 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="font-display text-gold tracking-[0.3em] text-sm">{pillar.numeral}</p>
        <h3 className="font-serif text-2xl text-ivory mt-1 group-hover:text-champagne transition-colors">{pillar.title}</h3>
        <p className="text-[13px] text-silver leading-relaxed mt-1.5 line-clamp-2 font-light">{pillar.short}</p>
        <span className="inline-flex items-center gap-2 mt-3 text-[10px] tracking-[0.28em] uppercase text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500">Explore <ArrowRight size={12} /></span>
      </div>
      <div className="absolute top-0 left-0 h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />
    </a>
  )
}
