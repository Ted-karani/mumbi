import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Lock, Unlock, ArrowLeft, ShieldAlert } from 'lucide-react'
import { toast } from 'sonner'

export const ProofSection = ({ onBack }) => {
  const [password, setPassword] = useState('')
  const [isUnlocked, setIsUnlocked] = useState(false)

  const handleUnlock = () => {
    if (password.toLowerCase() === 'mumbiisstupid') {
      setIsUnlocked(true)
      toast.success("Unlocked! Don't cry at what you're about to see.", { duration: 4000 })
    } else {
      toast.error('ERROR: Mumbi Behavior Detected!', { description: 'Incorrect password, you dummy.' })
    }
  }

  const images = [
    { url: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/e74896b1-c798-444e-81ea-fced9669005f/1779906604323_mumbi.jpg', caption: 'Exhibit A: The Chicken Whisperer' },
    { url: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/e74896b1-c798-444e-81ea-fced9669005f/1779906604324_mumbi2.jpg', caption: 'Exhibit B: Self-Care or Self-Scare?' },
    { url: 'https://storage.googleapis.com/dala-prod-public-storage/attachments/e74896b1-c798-444e-81ea-fced9669005f/1779906604324_mumbi3.jpg', caption: 'Exhibit C: Lost in the Sauce' },
  ]

  if (!isUnlocked) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4">
        <Button variant="ghost" onClick={onBack} className="mb-10 rounded-full hover:bg-red-100 text-red-600 font-black px-8">
          <ArrowLeft className="mr-3 w-6 h-6" /> Back to Safety
        </Button>
        <Card className="border-[6px] border-red-600 shadow-[0_40px_80px_rgba(220,38,38,0.3)] bg-red-50 p-10 rounded-[3rem] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-2 bg-red-600 animate-pulse" />
          <CardHeader className="text-center p-0 mb-10">
            <Lock className="w-24 h-24 mx-auto text-red-600 mb-6 animate-bounce" />
            <CardTitle className="text-4xl sm:text-5xl font-black text-red-600 uppercase tracking-tighter leading-none">Top Secret Evidence</CardTitle>
            <p className="text-lg font-black text-red-700 mt-4 uppercase tracking-widest opacity-80 italic">Protected by Karani's Security Protocol</p>
          </CardHeader>
          <CardContent className="space-y-6 p-0">
            <p className="text-sm font-black text-red-400 uppercase tracking-widest text-center">Enter Access Code</p>
            <Input
              type="password"
              placeholder="Password is: mumbi is... what?"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
              className="border-4 border-red-200 focus:border-red-600 rounded-[1.5rem] py-10 text-center text-2xl font-black bg-white shadow-inner uppercase placeholder:normal-case"
            />
            <Button onClick={handleUnlock} className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-10 rounded-[1.5rem] shadow-2xl uppercase text-2xl border-b-8 border-red-900 active:border-b-0 active:translate-y-2 transition-all">
              Bypass Security
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-12 py-10 max-w-7xl mx-auto px-4 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <Button variant="ghost" onClick={onBack} className="rounded-full hover:bg-red-100 text-red-600 font-black px-8 py-6 text-lg self-start">
          <ArrowLeft className="mr-3 w-6 h-6" /> Back to Home
        </Button>
        <h2 className="text-4xl sm:text-6xl font-black text-red-600 uppercase tracking-tighter flex items-center gap-4 bg-white px-10 py-6 rounded-full shadow-xl border-4 border-red-50">
          <Unlock className="w-10 h-10 sm:w-14 sm:h-14" /> The Truth Revealed
        </h2>
        <div className="hidden sm:block w-32" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.7, y: 50, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: i % 2 === 0 ? 3 : -3 }}
            transition={{ delay: i * 0.3, type: 'spring', stiffness: 100 }}
            className="group"
          >
            <div className="relative aspect-[3/4] rounded-[3rem] overflow-hidden border-[12px] border-white shadow-2xl group-hover:rotate-0 group-hover:scale-105 transition-all duration-500 cursor-crosshair">
              <img src={img.url} alt={img.caption} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 inset-x-0 p-8 text-white text-center font-black uppercase text-lg backdrop-blur-sm transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                {img.caption}
              </div>
            </div>
            <div className="mt-4 text-center">
              <p className="text-red-500 font-black uppercase tracking-widest text-xs opacity-50 italic">Confidential File #{i + 1}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <Card className="border-8 border-black bg-yellow-400 p-12 sm:p-20 text-center rounded-[4rem] shadow-[0_30px_0_rgba(0,0,0,0.1)] transform -rotate-1">
        <ShieldAlert className="w-24 h-24 mx-auto mb-8 text-black" />
        <p className="text-3xl sm:text-5xl font-black uppercase italic leading-none tracking-tighter">
          "I have screenshots of you and men. <br className="hidden sm:block" /> Don't play with me Mumbi."
        </p>
        <p className="mt-8 text-black/50 font-black uppercase tracking-[0.5em] text-sm italic">- Karani the King</p>
      </Card>
    </div>
  )
}
