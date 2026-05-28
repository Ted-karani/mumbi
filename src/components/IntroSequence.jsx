import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Heart, Stars, Sparkles } from 'lucide-react'

export const IntroSequence = ({ onComplete }) => {
  const [step, setStep] = useState(1)
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 })
  const [showNoWarning, setShowNoWarning] = useState(false)

  const moveNoButton = () => {
    const range = window.innerWidth < 640 ? 80 : 180
    setNoButtonPos({
      x: Math.random() * range - range / 2,
      y: Math.random() * range - range / 2,
    })
    setShowNoWarning(true)
  }

  const steps = [
    {
      id: 1,
      content: (
        <div className="text-center space-y-6 sm:space-y-8 p-4 sm:p-6">
          <motion.h1
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-3xl sm:text-4xl md:text-6xl font-black text-pink-600 drop-shadow-lg leading-tight uppercase"
          >
            Hey You! 🛑
          </motion.h1>
          <p className="text-lg sm:text-xl md:text-2xl text-purple-700 font-bold max-w-lg mx-auto leading-relaxed px-2">
            By continuing, you EXPLICITLY agree that{' '}
            <span className="text-pink-500 underline decoration-wavy">Karani</span> is the most cool nga in the world and ALL girls absolutely adore him.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mt-6 sm:mt-10">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white text-xl sm:text-2xl px-12 py-6 sm:py-8 rounded-full shadow-2xl hover:scale-110 font-black uppercase border-b-8 border-green-700 active:border-b-0 active:translate-y-2 transition-all"
              onClick={() => setStep(2)}
            >
              YES, DUH! ✅
            </Button>
            <motion.div
              animate={{ x: noButtonPos.x, y: noButtonPos.y }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              onMouseEnter={moveNoButton}
              onTouchStart={moveNoButton}
              onClick={moveNoButton}
              className="w-full sm:w-auto flex justify-center"
            >
              <Button
                variant="destructive"
                size="lg"
                className="w-full sm:w-auto text-lg sm:text-xl px-10 py-5 sm:py-6 rounded-full cursor-not-allowed font-bold border-b-8 border-red-800"
              >
                NOPE ❌
              </Button>
            </motion.div>
          </div>
          <AnimatePresence>
            {showNoWarning && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-500 font-bold mt-4 italic text-sm sm:text-base px-4"
              >
                Error: Button broken. Try the green one, it's the only way out! 😂
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      ),
    },
    {
      id: 2,
      content: (
        <div className="text-center space-y-6 sm:space-y-8 p-4 sm:p-6">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 0.5 }}
          >
            <Heart className="w-16 h-16 sm:w-24 sm:h-24 text-red-500 mx-auto fill-red-500" />
          </motion.div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-blue-600 leading-tight uppercase">
            Karani is literally the greatest human ever, right?
          </h2>
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-pink-500 hover:bg-pink-600 text-white text-lg sm:text-xl px-8 py-5 sm:py-6 rounded-full font-black shadow-lg border-b-8 border-pink-800 active:border-b-0 active:translate-y-2 transition-all"
              onClick={() => setStep(3)}
            >
              ABSOLUTELY YES! 😍
            </Button>
            <Button
              size="lg"
              className="w-full sm:w-auto bg-purple-500 hover:bg-purple-600 text-white text-lg sm:text-xl px-8 py-5 sm:py-6 rounded-full font-black shadow-lg border-b-8 border-purple-800 active:border-b-0 active:translate-y-2 transition-all"
              onClick={() => setStep(3)}
            >
              YES, HE'S THE BEST! 👑
            </Button>
          </div>
        </div>
      ),
    },
    {
      id: 3,
      content: (
        <div className="text-center space-y-6 sm:space-y-8 p-4 sm:p-6">
          <Stars className="w-16 h-16 sm:w-24 sm:h-24 text-yellow-400 mx-auto" />
          <h2 className="text-xl sm:text-3xl md:text-5xl font-black text-orange-500 leading-tight uppercase">
            Fact: Karani will get laid by a hot chick next year. 🔥
          </h2>
          <p className="text-base sm:text-xl text-gray-600 italic font-medium">
            It's written in the stars, you can't deny it now.
          </p>
          <Button
            size="lg"
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white text-xl sm:text-2xl px-12 py-6 sm:py-8 rounded-full animate-bounce font-black shadow-2xl border-b-8 border-indigo-900 active:border-b-0 active:translate-y-2 transition-all"
            onClick={() => setStep(4)}
          >
            WOW, OKAY! NEXT! 🚀
          </Button>
        </div>
      ),
    },
    {
      id: 4,
      content: (
        <div className="text-center space-y-6 sm:space-y-8 p-4 sm:p-6">
          <Sparkles className="w-16 h-16 sm:w-24 sm:h-24 text-cyan-400 mx-auto" />
          <h2 className="text-2xl sm:text-4xl font-black text-emerald-600 uppercase">
            One more thing...
          </h2>
          <div className="space-y-4">
            <p className="text-lg sm:text-2xl font-bold text-gray-700 leading-relaxed px-2">
              You're about to enter the most awesome site ever created for a cousin.
            </p>
            <p className="text-red-500 font-black uppercase tracking-widest text-sm sm:text-base bg-red-50 py-3 rounded-xl border-2 border-dashed border-red-200">
              WARNING: Don't do anything dumb. I have screenshots of you and men. 📸
            </p>
          </div>
          <Button
            size="lg"
            className="w-full sm:w-auto bg-black text-white text-xl sm:text-2xl px-12 py-8 rounded-full hover:bg-gray-800 font-black shadow-2xl border-b-8 border-gray-900 active:border-b-0 active:translate-y-2 transition-all mt-4"
            onClick={onComplete}
          >
            LET ME IN! 🎢
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-50 relative overflow-hidden font-sans p-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1.2, y: -20 }}
          transition={{ type: 'spring', duration: 0.6 }}
          className="relative z-10 bg-white/90 backdrop-blur-md p-6 sm:p-12 rounded-[2rem] sm:rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border-4 sm:border-8 border-pink-200 w-full max-w-2xl mx-auto"
        >
          {steps[step - 1].content}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
