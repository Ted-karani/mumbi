import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, Save, Trash2, PenTool } from 'lucide-react'
import { toast } from 'sonner'

export const Notepad = ({ onBack }) => {
  const [note, setNote] = useState(() => localStorage.getItem('mumbiNote') || '')

  const handleSave = () => {
    localStorage.setItem('mumbiNote', note)
    toast.success("Saved! Not that you'll remember to check it later.", {
      description: "Mumbi's forgetful mind is truly a marvel.",
    })
  }

  const handleClear = () => {
    if (window.confirm('Are you sure? Your only two brain cells might forget this forever.')) {
      setNote('')
      localStorage.removeItem('mumbiNote')
      toast.info('Cleared. Back to a blank mind, just like usual.')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" onClick={onBack} className="rounded-full hover:bg-yellow-100 text-yellow-600 font-bold">
          <ArrowLeft className="w-5 h-5 mr-1" /> Back
        </Button>
        <h2 className="text-2xl sm:text-3xl font-black text-yellow-600 flex items-center gap-2 uppercase">
          <PenTool className="w-6 h-6 sm:w-8 sm:h-8" /> Dumb Notes
        </h2>
      </div>
      <Card className="border-4 border-yellow-300 shadow-xl rounded-[2rem] overflow-hidden bg-yellow-50">
        <CardHeader className="bg-yellow-100 p-6 sm:p-8">
          <CardTitle className="text-xl font-black text-yellow-800 uppercase tracking-tight">The Forgetful Station</CardTitle>
          <p className="text-sm font-bold text-yellow-700 italic">"Because we both know you'll forget in 5 seconds."</p>
        </CardHeader>
        <CardContent className="p-6 sm:p-8 space-y-6">
          <Textarea
            placeholder="Type your useless thoughts here..."
            className="min-h-[300px] text-lg font-bold border-2 border-yellow-200 focus:border-yellow-400 rounded-2xl p-6 bg-white resize-none"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={handleSave} className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-black font-black py-8 rounded-2xl shadow-lg text-lg uppercase">
              <Save className="mr-2 w-6 h-6" /> Save Memory
            </Button>
            <Button variant="outline" onClick={handleClear} className="border-4 border-yellow-400 text-yellow-700 font-black py-8 rounded-2xl hover:bg-yellow-100 uppercase">
              <Trash2 className="mr-2 w-6 h-6" /> Wipe Mind
            </Button>
          </div>
        </CardContent>
      </Card>
      <div className="bg-white p-6 rounded-3xl border-4 border-yellow-200 text-center">
        <p className="font-bold text-yellow-600 italic">Warning: I still have the screenshots. Don't write anything illegal.</p>
      </div>
    </div>
  )
}
