import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Toaster } from 'sonner'
import { IntroSequence } from './components/IntroSequence'
import { ChineseLearning } from './components/ChineseLearning'
import { Entertainment } from './components/Games'
import { Notepad } from './components/Notepad'
import { ContactForm } from './components/ContactForm'
import { ProofSection } from './components/ProofSection'
import { Button } from '@/components/ui/button'
import { Sparkles, Brain, Gamepad2, PenTool, Mail, Home, ShieldCheck, AlertTriangle } from 'lucide-react'

function App() {
  const [introFinished, setIntroFinished] = useState(false)
  const [activeTab, setActiveTab] = useState('home')

  if (!introFinished) {
    return (
      <>
        <IntroSequence onComplete={() => setIntroFinished(true)} />
        <Toaster position="top-center" richColors />
      </>
    )
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-12 py-6 sm:py-12"
          >
            <div className="relative inline-block px-4">
              <motion.h1
                animate={{ rotate: [-1, 1, -1] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="text-5xl sm:text-7xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 drop-shadow-xl leading-none uppercase tracking-tighter"
              >
                Mumbi's World
              </motion.h1>
              <div className="absolute -top-8 -right-8 sm:-top-12 sm:-right-12 animate-bounce">
                <Sparkles className="w-12 h-12 sm:w-20 sm:h-20 text-yellow-400 fill-yellow-400 drop-shadow-md" />
              </div>
            </div>

            <p className="text-xl sm:text-3xl font-black text-gray-600 max-w-3xl mx-auto leading-tight px-6 uppercase tracking-tight">
              Welcome to the best website ever created. <br className="hidden sm:block" />
              You agreed Karani is cool, so you're allowed to stay. <br className="hidden sm:block" />
              Don't be a Mumbi, go learn something or play a game!
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10 max-w-7xl mx-auto px-4 sm:px-10">
              <NavCard title="Chinese Study" desc="Stop being lazy and learn characters" icon={<Brain className="w-10 h-10 sm:w-14 sm:h-14" />} color="bg-indigo-500 shadow-indigo-200" onClick={() => setActiveTab('chinese')} />
              <NavCard title="Fun & Games" desc="Jokes and useless life games" icon={<Gamepad2 className="w-10 h-10 sm:w-14 sm:h-14" />} color="bg-pink-500 shadow-pink-200" onClick={() => setActiveTab('fun')} />
              <NavCard title="Secret Proof" desc="TOP SECRET. KEEP OUT." icon={<ShieldCheck className="w-10 h-10 sm:w-14 sm:h-14" />} color="bg-red-600 shadow-red-200" onClick={() => setActiveTab('proof')} />
              <NavCard title="Dumb Notes" desc="Store your forgetful thoughts" icon={<PenTool className="w-10 h-10 sm:w-14 sm:h-14" />} color="bg-yellow-500 shadow-yellow-200" onClick={() => setActiveTab('notes')} />
              <NavCard title="Contact Goat" desc="Talk to the king himself" icon={<Mail className="w-10 h-10 sm:w-14 sm:h-14" />} color="bg-emerald-500 shadow-emerald-200" onClick={() => setActiveTab('contact')} />
            </div>

            <div className="mt-16 sm:mt-24 px-4 max-w-2xl mx-auto">
              <div className="border-[6px] border-yellow-400 bg-yellow-50 p-8 flex items-center gap-6 text-left rounded-[2.5rem] shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <AlertTriangle className="w-16 h-16 text-red-500 shrink-0 animate-pulse" />
                <p className="font-black text-red-600 uppercase text-lg sm:text-xl leading-tight">
                  Warning: Don't do anything dumb. <br /> I have screenshots of you and men. 📸
                </p>
              </div>
            </div>
          </motion.div>
        )
      case 'chinese': return <ChineseLearning onBack={() => setActiveTab('home')} />
      case 'fun':     return <Entertainment onBack={() => setActiveTab('home')} />
      case 'proof':   return <ProofSection onBack={() => setActiveTab('home')} />
      case 'notes':   return <Notepad onBack={() => setActiveTab('home')} />
      case 'contact': return <ContactForm onBack={() => setActiveTab('home')} />
      default:        return null
    }
  }

  return (
    <div className="min-h-screen bg-[#fdfcf0] font-sans selection:bg-pink-200 flex flex-col pb-10">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b-[6px] border-black/5 px-4 py-4 sm:py-6 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
          <div
            className="text-2xl sm:text-4xl font-black cursor-pointer flex items-center gap-3 text-pink-600 flex-shrink-0 uppercase tracking-tighter"
            onClick={() => setActiveTab('home')}
          >
            <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 fill-pink-600 animate-pulse" /> Mumbi Hub
          </div>
          <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto no-scrollbar py-2 px-1">
            <NavButton active={activeTab === 'home'}    onClick={() => setActiveTab('home')}    label="Home"     icon={<Home className="w-5 h-5" />} />
            <NavButton active={activeTab === 'chinese'} onClick={() => setActiveTab('chinese')} label="Learn"    icon={<Brain className="w-5 h-5" />} />
            <NavButton active={activeTab === 'fun'}     onClick={() => setActiveTab('fun')}     label="Arcade"   icon={<Gamepad2 className="w-5 h-5" />} />
            <NavButton active={activeTab === 'proof'}   onClick={() => setActiveTab('proof')}   label="Evidence" icon={<ShieldCheck className="w-5 h-5" />} />
            <NavButton active={activeTab === 'notes'}   onClick={() => setActiveTab('notes')}   label="Memory"   icon={<PenTool className="w-5 h-5" />} />
            <NavButton active={activeTab === 'contact'} onClick={() => setActiveTab('contact')} label="The Goat" icon={<Mail className="w-5 h-5" />} />
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-10 sm:py-14 flex-grow w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.98 }}
            transition={{ duration: 0.3, type: 'spring', stiffness: 100 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="text-center py-10 sm:py-16 text-gray-400 font-black text-sm sm:text-base px-10 tracking-widest uppercase opacity-50">
        Made with ❤️ for my favorite cousin. Don't forget, I have screenshots.
      </footer>

      <Toaster position="top-center" richColors />
    </div>
  )
}

const NavCard = ({ title, desc, icon, color, onClick }) => (
  <motion.div
    whileHover={{ y: -10, scale: 1.05, rotate: 1 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={`${color} p-10 sm:p-14 rounded-[3rem] text-white cursor-pointer shadow-2xl border-[6px] border-black/5 text-left h-full flex flex-col justify-between transition-all group`}
  >
    <div className="bg-white/20 w-16 h-16 sm:w-24 sm:h-24 rounded-[1.5rem] sm:rounded-[2.5rem] flex items-center justify-center mb-10 group-hover:bg-white/30 transition-colors shadow-inner">
      {icon}
    </div>
    <div className="space-y-4">
      <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter leading-none">{title}</h3>
      <p className="text-lg sm:text-xl font-black opacity-80 uppercase tracking-wide">{desc}</p>
    </div>
  </motion.div>
)

const NavButton = ({ active, onClick, label, icon }) => (
  <Button
    variant={active ? 'default' : 'ghost'}
    size="lg"
    onClick={onClick}
    className={`rounded-full px-6 sm:px-10 font-black flex items-center gap-3 transition-all h-12 sm:h-16 text-xs sm:text-lg uppercase tracking-widest ${
      active
        ? 'bg-pink-600 text-white hover:bg-pink-700 shadow-xl border-b-4 border-pink-800'
        : 'text-gray-500 hover:bg-pink-50 hover:text-pink-600'
    }`}
  >
    <span className="hidden md:inline">{icon}</span> {label}
  </Button>
)

export default App
