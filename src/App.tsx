import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Navbar, Footer } from './components/chrome'
import Home from './pages/Home'
import { PillarsIndex, PillarPage } from './pages/Pillars'
import Library from './pages/Library'
import Challenge from './pages/Challenge'
import Assessment from './pages/Assessment'
import Experiences from './pages/Experiences'
import Daily from './pages/Daily'
import Dashboard from './pages/Dashboard'
import { Reveal, GoldButton } from './components/ui'

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '')
  const [pathPart, queryPart] = raw.split('?')
  const segments = pathPart.split('/').filter(Boolean)
  const query = new URLSearchParams(queryPart ?? '')
  return { segments, query }
}

export default function App() {
  const [route, setRoute] = useState(parseHash)
  useEffect(() => {
    const on = () => { setRoute(parseHash()); window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  const [seg, param] = route.segments
  let page: React.ReactNode
  switch (seg) {
    case undefined: page = <Home />; break
    case 'pillars': page = <PillarsIndex />; break
    case 'pillar': page = <PillarPage id={param ?? 'physical'} />; break
    case 'library': page = <Library />; break
    case 'challenge': page = <Challenge />; break
    case 'assessment': page = <Assessment />; break
    case 'experiences': page = <Experiences initialTab={route.query.get('tab') ?? undefined} />; break
    case 'daily': page = <Daily />; break
    case 'dashboard': page = <Dashboard />; break
    default:
      page = (
        <div className="pt-44 pb-28 max-w-2xl mx-auto px-5 text-center">
          <p className="font-display text-gold text-xl tracking-[0.4em]">404</p>
          <h1 className="font-display text-5xl text-ivory mt-4">This room does not exist</h1>
          <p className="text-silver mt-4 font-light">Even a gentleman occasionally opens the wrong door. The library, however, is exactly where you left it.</p>
          <div className="mt-8"><GoldButton href="#/">Return to the Entrance Hall</GoldButton></div>
        </div>
      )
  }

  return (
    <div className="grain min-h-screen bg-obsidian text-ivory">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main key={location.hash} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
          {page}
          <Footer />
        </motion.main>
      </AnimatePresence>
    </div>
  )
}
