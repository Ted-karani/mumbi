import React, { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { JOKES, LIFE_TIPS, KNOCK_KNOCK_JOKES } from '@/lib/data'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Laugh, Zap, MessageSquare, Grid3X3, RefreshCw, ArrowLeft, ArrowUp, ArrowDown, ArrowRight, Play, Pause } from 'lucide-react'

export const Entertainment = ({ onBack }) => (
  <div className="space-y-6 sm:space-y-8">
    <div className="flex items-center gap-3">
      <Button variant="ghost" size="sm" onClick={onBack} className="rounded-full hover:bg-purple-100 text-purple-600 font-bold">
        <ArrowLeft className="w-5 h-5 mr-1" /> Back
      </Button>
      <h2 className="text-2xl sm:text-3xl font-black text-purple-600 uppercase tracking-tight">Mumbi's Fun Arcade</h2>
    </div>

    <Tabs defaultValue="tictactoe" className="w-full">
      <TabsList className="flex overflow-x-auto sm:grid sm:grid-cols-6 h-auto p-2 bg-purple-100 rounded-2xl border-2 border-purple-200 gap-2 no-scrollbar mb-6">
        <TabsTrigger value="tictactoe" className="flex-shrink-0 px-4 py-2 rounded-xl data-[state=active]:bg-purple-600 data-[state=active]:text-white font-bold">Tic-Tac-Toe</TabsTrigger>
        <TabsTrigger value="snake" className="flex-shrink-0 px-4 py-2 rounded-xl data-[state=active]:bg-purple-600 data-[state=active]:text-white font-bold">Snake</TabsTrigger>
        <TabsTrigger value="sudoku" className="flex-shrink-0 px-4 py-2 rounded-xl data-[state=active]:bg-purple-600 data-[state=active]:text-white font-bold">Sudoku</TabsTrigger>
        <TabsTrigger value="jokes" className="flex-shrink-0 px-4 py-2 rounded-xl data-[state=active]:bg-purple-600 data-[state=active]:text-white font-bold">Jokes</TabsTrigger>
        <TabsTrigger value="tips" className="flex-shrink-0 px-4 py-2 rounded-xl data-[state=active]:bg-purple-600 data-[state=active]:text-white font-bold">Tips</TabsTrigger>
        <TabsTrigger value="knock" className="flex-shrink-0 px-4 py-2 rounded-xl data-[state=active]:bg-purple-600 data-[state=active]:text-white font-bold">Knock</TabsTrigger>
      </TabsList>
      <div className="mt-4">
        <TabsContent value="tictactoe"><TicTacToe /></TabsContent>
        <TabsContent value="snake"><SnakeGame /></TabsContent>
        <TabsContent value="sudoku"><SudokuGame /></TabsContent>
        <TabsContent value="jokes"><JokeGenerator /></TabsContent>
        <TabsContent value="tips"><LifeTips /></TabsContent>
        <TabsContent value="knock"><KnockKnockSim /></TabsContent>
      </div>
    </Tabs>
  </div>
)

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [isXNext, setIsXNext] = useState(true)

  const calcWinner = (sq) => {
    const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
    for (const [a, b, c] of lines) {
      if (sq[a] && sq[a] === sq[b] && sq[a] === sq[c]) return sq[a]
    }
    return sq.includes(null) ? null : 'Draw'
  }

  const winner = calcWinner(board)

  const handleClick = (i) => {
    if (winner || board[i]) return
    const nb = board.slice()
    nb[i] = isXNext ? 'X' : 'O'
    setBoard(nb)
    setIsXNext(!isXNext)
  }

  return (
    <Card className="border-4 border-pink-400 bg-pink-50 p-6 sm:p-8 max-w-md mx-auto rounded-[2rem] shadow-xl">
      <CardHeader className="text-center p-0 mb-6">
        <CardTitle className="text-3xl font-black text-pink-600 uppercase tracking-tighter">TIC-TAC-TOE</CardTitle>
        <div className={`mt-2 font-black uppercase text-xl ${winner ? 'text-green-600 animate-bounce' : 'text-pink-500'}`}>
          {winner === 'Draw' ? "It's a Draw! 🤝" : winner ? `Winner: ${winner} 🏆` : `Next: ${isXNext ? 'X' : 'O'}`}
        </div>
      </CardHeader>
      <div className="grid grid-cols-3 gap-3">
        {board.map((val, i) => (
          <Button
            key={i}
            onClick={() => handleClick(i)}
            className={`h-24 sm:h-32 text-5xl font-black rounded-[1.5rem] border-4 border-black/5 shadow-inner transition-all ${val === 'X' ? 'bg-indigo-500 text-white scale-105' : val === 'O' ? 'bg-pink-500 text-white scale-105' : 'bg-white text-gray-100 hover:bg-pink-100 hover:text-pink-200'}`}
          >
            {val}
          </Button>
        ))}
      </div>
      <Button onClick={() => { setBoard(Array(9).fill(null)); setIsXNext(true) }} className="w-full mt-8 bg-pink-600 hover:bg-pink-700 text-white font-black py-8 rounded-[1.5rem] shadow-lg uppercase text-xl border-b-8 border-pink-800 active:border-b-0 active:translate-y-1 transition-all">
        Restart Game
      </Button>
    </Card>
  )
}

const SnakeGame = () => {
  const GRID = 20
  const [snake, setSnake] = useState([{ x: 10, y: 10 }])
  const [food, setFood] = useState({ x: 5, y: 5 })
  const [dir, setDir] = useState({ x: 1, y: 0 })
  const [gameOver, setGameOver] = useState(false)
  const [score, setScore] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  const moveSnake = useCallback(() => {
    if (gameOver || !isPlaying) return
    setSnake((prev) => {
      const head = { x: prev[0].x + dir.x, y: prev[0].y + dir.y }
      if (head.x < 0 || head.x >= GRID || head.y < 0 || head.y >= GRID || prev.some(s => s.x === head.x && s.y === head.y)) {
        setGameOver(true)
        setIsPlaying(false)
        return prev
      }
      const next = [head, ...prev]
      if (head.x === food.x && head.y === food.y) {
        setScore(s => s + 1)
        setFood({ x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) })
      } else {
        next.pop()
      }
      return next
    })
  }, [dir, food, gameOver, isPlaying])

  useEffect(() => {
    const interval = setInterval(moveSnake, 150)
    return () => clearInterval(interval)
  }, [moveSnake])

  const changeDir = (d) => {
    if ((d.x !== 0 && dir.x !== -d.x) || (d.y !== 0 && dir.y !== -d.y)) setDir(d)
  }

  const reset = () => {
    setSnake([{ x: 10, y: 10 }])
    setFood({ x: 5, y: 5 })
    setDir({ x: 1, y: 0 })
    setGameOver(false)
    setScore(0)
    setIsPlaying(true)
  }

  return (
    <Card className="border-4 border-emerald-400 bg-emerald-50 p-4 sm:p-6 max-w-md mx-auto text-center rounded-[2rem] shadow-xl">
      <div className="flex justify-between items-center mb-4 px-2">
        <span className="font-black text-emerald-700 text-lg uppercase">Score: {score}</span>
        <h3 className="text-xl font-black text-emerald-700 uppercase tracking-widest">Snake</h3>
        <Button variant="ghost" size="sm" onClick={() => setIsPlaying(!isPlaying)} className="rounded-full hover:bg-emerald-200">
          {isPlaying ? <Pause className="fill-emerald-700 w-5 h-5" /> : <Play className="fill-emerald-700 w-5 h-5" />}
        </Button>
      </div>
      <div
        className="bg-emerald-900 aspect-square relative border-4 border-emerald-700 rounded-xl overflow-hidden"
        style={{ display: 'grid', gridTemplateColumns: `repeat(${GRID}, 1fr)`, gridTemplateRows: `repeat(${GRID}, 1fr)` }}
      >
        {Array.from({ length: GRID * GRID }).map((_, i) => {
          const x = i % GRID, y = Math.floor(i / GRID)
          const isHead = snake[0].x === x && snake[0].y === y
          const isBody = snake.some(s => s.x === x && s.y === y)
          const isFood = food.x === x && food.y === y
          return (
            <div key={i} className={`w-full h-full ${isHead ? 'bg-white rounded-sm' : isBody ? 'bg-emerald-400 rounded-sm' : isFood ? 'bg-red-500 animate-pulse rounded-full' : ''}`} />
          )
        })}
        {gameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center p-4 z-20">
            <p className="text-white font-black text-3xl mb-6 uppercase">Mumbi Failure!</p>
            <Button onClick={reset} className="bg-emerald-500 hover:bg-emerald-600 text-white font-black px-12 py-8 rounded-2xl text-xl shadow-2xl uppercase">Retry</Button>
          </div>
        )}
        {!isPlaying && !gameOver && (
          <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center z-20">
            <Button onClick={reset} className="bg-emerald-500 hover:bg-emerald-600 text-white font-black px-12 py-8 rounded-2xl text-xl shadow-2xl uppercase">Start Game</Button>
          </div>
        )}
      </div>
      <div className="flex flex-col items-center gap-2 mt-6">
        <Button onClick={() => changeDir({ x: 0, y: -1 })} className="h-14 w-14 bg-emerald-600 hover:bg-emerald-700 rounded-2xl"><ArrowUp className="w-7 h-7" /></Button>
        <div className="flex gap-4">
          <Button onClick={() => changeDir({ x: -1, y: 0 })} className="h-14 w-14 bg-emerald-600 hover:bg-emerald-700 rounded-2xl"><ArrowLeft className="w-7 h-7" /></Button>
          <Button onClick={() => changeDir({ x: 0, y: 1 })} className="h-14 w-14 bg-emerald-600 hover:bg-emerald-700 rounded-2xl"><ArrowDown className="w-7 h-7" /></Button>
          <Button onClick={() => changeDir({ x: 1, y: 0 })} className="h-14 w-14 bg-emerald-600 hover:bg-emerald-700 rounded-2xl"><ArrowRight className="w-7 h-7" /></Button>
        </div>
      </div>
    </Card>
  )
}

const SudokuGame = () => {
  const [board, setBoard] = useState([])
  const generateBoard = () => {
    const b = Array(9).fill(null).map(() => Array(9).fill(null))
    for (let i = 0; i < 25; i++) b[Math.floor(Math.random() * 9)][Math.floor(Math.random() * 9)] = Math.floor(Math.random() * 9) + 1
    setBoard(b)
  }
  useEffect(() => { generateBoard() }, [])
  return (
    <Card className="border-4 border-indigo-400 bg-indigo-50 p-4 sm:p-8 w-full max-w-md mx-auto rounded-[2rem] shadow-2xl">
      <CardHeader className="text-center p-0 mb-6">
        <CardTitle className="text-2xl font-black text-indigo-700 uppercase tracking-tighter">Dumb Sudoku</CardTitle>
        <p className="text-sm text-gray-500 font-bold italic mt-1">I just put random numbers. If it's unsolvable, that's your fault.</p>
      </CardHeader>
      <CardContent className="p-0">
        <div className="grid grid-cols-9 gap-1 border-4 border-indigo-200 p-2 bg-indigo-100 rounded-xl">
          {board.map((row, ri) => row.map((val, ci) => (
            <div key={`${ri}-${ci}`} className={`aspect-square bg-white flex items-center justify-center font-black text-sm sm:text-xl border-2 border-indigo-50 rounded-md ${val ? 'text-indigo-900' : 'text-transparent'}`}>
              {val}
            </div>
          )))}
        </div>
        <Button onClick={generateBoard} className="w-full mt-8 bg-indigo-600 hover:bg-indigo-700 text-white font-black py-8 rounded-[1.5rem] shadow-lg uppercase text-lg border-b-8 border-indigo-900 active:border-b-0 active:translate-y-1 transition-all">
          Regenerate Board
        </Button>
      </CardContent>
    </Card>
  )
}

const JokeGenerator = () => {
  const [joke, setJoke] = useState(JOKES[0])
  return (
    <Card className="border-4 border-yellow-400 bg-yellow-50 text-center p-6 sm:p-12 max-w-2xl mx-auto rounded-[3rem] shadow-2xl">
      <motion.div key={joke} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-10">
        <Laugh className="w-20 h-20 text-yellow-500 mx-auto animate-pulse" />
        <h3 className="text-3xl sm:text-4xl font-black text-yellow-700 uppercase tracking-tighter">Random Chuckle</h3>
        <p className="text-2xl sm:text-3xl font-bold text-gray-800 italic leading-relaxed px-4">"{joke}"</p>
        <Button onClick={() => setJoke(JOKES[Math.floor(Math.random() * JOKES.length)])} size="lg" className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-600 text-black font-black text-xl px-16 py-10 rounded-full shadow-2xl border-b-8 border-black active:border-b-0 active:translate-y-1 transition-all uppercase">
          Another One! <RefreshCw className="ml-3 w-8 h-8" />
        </Button>
      </motion.div>
    </Card>
  )
}

const LifeTips = () => {
  const [tip, setTip] = useState(LIFE_TIPS[0])
  return (
    <Card className="border-4 border-emerald-400 bg-emerald-50 text-center p-6 sm:p-12 max-w-2xl mx-auto rounded-[3rem] shadow-2xl">
      <motion.div key={tip} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="space-y-10">
        <Zap className="w-20 h-20 text-emerald-500 mx-auto animate-bounce" />
        <h3 className="text-3xl sm:text-4xl font-black text-emerald-700 uppercase tracking-tighter">Anti-Mumbi Advice</h3>
        <p className="text-2xl sm:text-3xl font-bold text-gray-800 leading-relaxed italic px-4">"{tip}"</p>
        <Button onClick={() => setTip(LIFE_TIPS[Math.floor(Math.random() * LIFE_TIPS.length)])} size="lg" className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xl px-16 py-10 rounded-full shadow-2xl border-b-8 border-emerald-800 active:border-b-0 active:translate-y-1 transition-all uppercase">
          Fix My Life! <Zap className="ml-3 w-8 h-8 fill-white" />
        </Button>
      </motion.div>
    </Card>
  )
}

const KnockKnockSim = () => {
  const [step, setStep] = useState(0)
  const [joke, setJoke] = useState(KNOCK_KNOCK_JOKES[0])
  const reset = () => { setJoke(KNOCK_KNOCK_JOKES[Math.floor(Math.random() * KNOCK_KNOCK_JOKES.length)]); setStep(0) }
  return (
    <Card className="border-4 border-blue-400 bg-blue-50 p-6 sm:p-12 text-center min-h-[400px] flex flex-col items-center justify-center rounded-[3rem] shadow-2xl max-w-xl mx-auto">
      <div className="space-y-10 w-full">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div key="q1" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="space-y-8">
              <MessageSquare className="w-20 h-20 text-blue-500 mx-auto animate-bounce" />
              <p className="text-4xl sm:text-5xl font-black text-blue-700 uppercase">{joke.q}</p>
              <Button onClick={() => setStep(1)} size="lg" className="w-full bg-blue-600 text-white rounded-full py-10 text-2xl font-black uppercase shadow-xl border-b-8 border-blue-900 active:border-b-0 active:translate-y-1 transition-all">{joke.a}</Button>
            </motion.div>
          )}
          {step === 1 && (
            <motion.div key="q2" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="space-y-8">
              <p className="text-4xl sm:text-5xl font-black text-blue-700 uppercase">{joke.next.q}</p>
              <Button onClick={() => setStep(2)} size="lg" className="w-full bg-blue-600 text-white rounded-full py-10 text-2xl font-black uppercase shadow-xl border-b-8 border-blue-900 active:border-b-0 active:translate-y-1 transition-all">{joke.next.a}</Button>
            </motion.div>
          )}
          {step === 2 && (
            <motion.div key="final" initial={{ opacity: 0, scale: 1.5 }} animate={{ opacity: 1, scale: 1 }} className="space-y-10">
              <p className="text-4xl sm:text-6xl font-black text-pink-600 leading-tight uppercase tracking-tighter">{joke.next.final}</p>
              <Button onClick={reset} variant="outline" className="w-full border-4 border-blue-400 text-blue-600 rounded-full py-10 text-2xl font-black uppercase hover:bg-blue-100 transition-all">Haha, Again! 😂</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Card>
  )
}
