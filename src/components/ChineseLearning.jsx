import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CHINESE_DATA, ROASTS } from '@/lib/data'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { Trophy, BookOpen, Brain, ArrowLeft } from 'lucide-react'

export const ChineseLearning = ({ onBack }) => {
  const [view, setView] = useState('topic')
  const [selectedTopic, setSelectedTopic] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [awards, setAwards] = useState(() => {
    try { return JSON.parse(localStorage.getItem('chineseAwards') || '[]') } catch { return [] }
  })

  const startQuiz = (topic) => {
    setSelectedTopic(topic)
    setCurrentQuestion(0)
    setScore(0)
    setView('quiz')
  }

  const handleAnswer = (index) => {
    if (!selectedTopic) return
    let newScore = score
    if (index === selectedTopic.questions[currentQuestion].a) {
      newScore = score + 1
      setScore(newScore)
      const roast = ROASTS.correct[Math.floor(Math.random() * ROASTS.correct.length)]
      toast.success('Correct!', { description: roast, icon: '👏' })
    } else {
      const roast = ROASTS.incorrect[Math.floor(Math.random() * ROASTS.incorrect.length)]
      toast.error('Wrong!', { description: roast, icon: '🤡' })
    }
    if (currentQuestion + 1 < selectedTopic.questions.length) {
      setCurrentQuestion((c) => c + 1)
    } else {
      finishQuiz(newScore)
    }
  }

  const finishQuiz = (finalScore) => {
    setView('result')
    if (finalScore >= 3) {
      const newAward = `Elite Scholar - ${selectedTopic?.topic}`
      if (!awards.includes(newAward)) {
        const updated = [...awards, newAward]
        setAwards(updated)
        localStorage.setItem('chineseAwards', JSON.stringify(updated))
        toast.success('NEW AWARD UNLOCKED! 🏆', { description: newAward })
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack} className="rounded-full hover:bg-indigo-100 text-indigo-600 font-black px-6">
            <ArrowLeft className="w-6 h-6 mr-1" /> Back
          </Button>
          <h2 className="text-3xl sm:text-4xl font-black text-indigo-600 flex items-center gap-3 uppercase tracking-tighter">
            <BookOpen className="w-8 h-8 sm:w-10 sm:h-10" /> Learn Chinese
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 justify-end">
          {awards.map((a, i) => (
            <Badge key={i} className="bg-yellow-400 text-black hover:bg-yellow-500 font-black border-2 border-black text-xs px-4 py-2 rounded-full shadow-lg">
              <Trophy className="w-4 h-4 mr-1 fill-black" /> {a}
            </Badge>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === 'topic' && (
          <motion.div
            key="topics"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-12"
          >
            {CHINESE_DATA.map((topic, i) => (
              <Card
                key={i}
                className="border-4 border-indigo-200 overflow-hidden hover:border-indigo-500 transition-all cursor-pointer group shadow-lg hover:shadow-2xl hover:-translate-y-2 rounded-[2rem]"
                onClick={() => startQuiz(topic)}
              >
                <CardHeader className="bg-indigo-50 group-hover:bg-indigo-100 transition-colors p-6">
                  <CardTitle className="text-xl flex items-center justify-between font-black uppercase tracking-tight text-indigo-700">
                    {topic.topic}
                    <Badge
                      variant={topic.difficulty === 'Easy' ? 'secondary' : topic.difficulty === 'Medium' ? 'default' : 'destructive'}
                      className="rounded-full px-4 font-black"
                    >
                      {topic.difficulty}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-10 text-center">
                  <Brain className="w-16 h-16 mx-auto text-indigo-400 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300" />
                  <p className="mt-6 font-black text-gray-400 uppercase tracking-widest text-xs">Start Lesson</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        )}

        {view === 'quiz' && selectedTopic && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-3xl mx-auto w-full py-6 px-4"
          >
            <Card className="border-8 border-pink-400 shadow-[0_30px_60px_rgba(0,0,0,0.15)] overflow-hidden rounded-[3rem]">
              <CardHeader className="p-8 sm:p-12 bg-pink-50 border-b-4 border-pink-100">
                <div className="flex justify-between items-center mb-10">
                  <span className="text-sm font-black text-pink-500 uppercase tracking-[0.2em] bg-white px-6 py-2 rounded-full border-2 border-pink-200 shadow-sm">
                    Question {currentQuestion + 1} / {selectedTopic.questions.length}
                  </span>
                  <div className="h-5 w-40 sm:w-64 bg-white border-4 border-pink-200 rounded-full overflow-hidden shadow-inner">
                    <div
                      className="h-full bg-pink-500 transition-all duration-700 ease-out"
                      style={{ width: `${((currentQuestion + 1) / selectedTopic.questions.length) * 100}%` }}
                    />
                  </div>
                </div>
                <CardTitle className="text-3xl sm:text-5xl text-center py-6 font-black text-pink-700 leading-tight uppercase tracking-tighter drop-shadow-sm">
                  {selectedTopic.questions[currentQuestion].q}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-1 gap-5 p-10 sm:p-16">
                {selectedTopic.questions[currentQuestion].options.map((opt, idx) => (
                  <Button
                    key={idx}
                    variant="outline"
                    className="h-auto py-10 text-2xl sm:text-4xl font-black border-4 border-pink-100 hover:bg-pink-500 hover:border-pink-600 hover:text-white transition-all rounded-[2.5rem] whitespace-normal text-center px-10 shadow-[0_10px_0_rgb(251,207,232)] hover:shadow-none hover:translate-y-2"
                    onClick={() => handleAnswer(idx)}
                  >
                    {opt}
                  </Button>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {view === 'result' && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center p-12 sm:p-24 bg-white rounded-[4rem] border-8 sm:border-[16px] border-yellow-300 shadow-2xl max-w-2xl mx-auto my-12"
          >
            <Trophy className="w-32 h-32 sm:w-48 sm:h-48 text-yellow-500 mx-auto mb-10 animate-bounce drop-shadow-lg" />
            <h3 className="text-5xl sm:text-7xl font-black mb-6 uppercase tracking-tighter text-gray-900">Lesson Over!</h3>
            <p className="text-3xl sm:text-4xl font-black text-gray-600 mb-12 bg-yellow-50 inline-block px-10 py-4 rounded-full border-4 border-yellow-100 shadow-inner">
              Score: {score} / {selectedTopic?.questions.length}
            </p>
            <div className="bg-yellow-50 p-10 sm:p-14 rounded-[3rem] mb-14 border-4 border-yellow-200 italic text-2xl sm:text-3xl font-black text-yellow-800 shadow-xl">
              "{score === selectedTopic?.questions.length
                ? ROASTS.correct[Math.floor(Math.random() * ROASTS.correct.length)]
                : ROASTS.incorrect[Math.floor(Math.random() * ROASTS.incorrect.length)]}"
            </div>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button
                size="lg"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-16 py-12 rounded-full text-2xl font-black shadow-2xl uppercase border-b-8 border-indigo-900 active:border-b-0 active:translate-y-2 transition-all"
                onClick={() => setView('topic')}
              >
                More Topics
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-8 border-indigo-600 text-indigo-600 px-16 py-12 rounded-full text-2xl font-black uppercase hover:bg-indigo-50 transition-all"
                onClick={onBack}
              >
                Dashboard
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
