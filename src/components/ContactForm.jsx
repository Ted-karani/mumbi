import React from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Instagram, Send, Crown, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'

export const ContactForm = ({ onBack }) => {
  const INSTAGRAM_USER = 'la_karani'

  const openDM = () => {
    // Opens Instagram DM on mobile app, falls back to profile on desktop
    window.open(`https://ig.me/m/${INSTAGRAM_USER}`, '_blank')
  }

  const openProfile = () => {
    window.open(`https://www.instagram.com/${INSTAGRAM_USER}`, '_blank')
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={onBack} className="rounded-full hover:bg-pink-100 text-pink-600 font-bold">
          <ArrowLeft className="w-5 h-5 mr-1" /> Back
        </Button>
        <h2 className="text-2xl sm:text-3xl font-black text-pink-600 flex items-center gap-2 uppercase">
          <Crown className="w-6 h-6 sm:w-8 sm:h-8" /> Contact Goat
        </h2>
      </div>

      {/* Main Instagram Card */}
      <Card className="border-4 border-pink-300 shadow-2xl rounded-[2.5rem] overflow-hidden">
        <CardHeader className="p-0">
          {/* Instagram gradient header */}
          <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 p-10 sm:p-14 text-center">
            <motion.div
              animate={{ rotate: [0, -5, 5, 0], scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="inline-block bg-white/20 p-6 rounded-[2rem] mb-6 backdrop-blur-sm border-4 border-white/30"
            >
              <Instagram className="w-16 h-16 sm:w-20 sm:h-20 text-white" />
            </motion.div>
            <CardTitle className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tighter drop-shadow-lg">
              @{INSTAGRAM_USER}
            </CardTitle>
            <p className="text-white/80 font-black uppercase tracking-widest text-sm mt-3">
              The King's Instagram
            </p>
          </div>
        </CardHeader>

        <CardContent className="p-8 sm:p-12 bg-white space-y-6">
          {/* DM Button — primary action */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
            <Button
              onClick={openDM}
              className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 hover:opacity-90 text-white font-black py-10 rounded-[2rem] shadow-2xl text-xl sm:text-2xl uppercase tracking-widest border-b-8 border-purple-900 active:border-b-0 active:translate-y-2 transition-all flex items-center justify-center gap-4"
            >
              <MessageCircle className="w-8 h-8 fill-white" />
              Send a DM
            </Button>
          </motion.div>

          {/* View Profile Button */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
            <Button
              onClick={openProfile}
              variant="outline"
              className="w-full border-4 border-pink-300 text-pink-600 font-black py-8 rounded-[2rem] text-lg sm:text-xl uppercase tracking-widest hover:bg-pink-50 transition-all flex items-center justify-center gap-3"
            >
              <Instagram className="w-6 h-6" />
              View Profile
            </Button>
          </motion.div>

          {/* Info note */}
          <p className="text-center text-gray-400 font-bold text-sm italic">
            Tapping "Send a DM" opens Instagram and starts a message directly to @{INSTAGRAM_USER}
          </p>
        </CardContent>
      </Card>

      {/* Warning card */}
      <div className="p-6 sm:p-8 bg-red-50 border-4 border-dashed border-red-300 rounded-[1.5rem] sm:rounded-3xl text-center shadow-sm">
        <h4 className="text-xl sm:text-2xl font-black text-red-600 mb-2 uppercase tracking-wide">Final Warning 🛑</h4>
        <p className="text-red-800 font-bold uppercase tracking-tight text-xs sm:text-sm leading-relaxed">
          DON'T DO ANYTHING DUMB. I LITERALLY HAVE SCREENSHOTS OF YOU AND MEN.
          DON'T TEST ME. I'M WATCHING. ALWAYS. 👀
        </p>
      </div>
    </div>
  )
}
