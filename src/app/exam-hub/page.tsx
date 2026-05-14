"use client";

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, CheckCircle, ArrowRight, Check, ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ExamHubPage() {
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [finished, setFinished] = useState(false);
  const [timer, setTimer] = useState(600); // 10 minutes
  
  const questions = [
    {
      q: "What is the derivative of x^2?",
      options: ["x", "2x", "x^2", "1"],
      correct: 1
    },
    {
      q: "If f(x) = sin(x), what is f'(x)?",
      options: ["cos(x)", "-cos(x)", "sin(x)", "tan(x)"],
      correct: 0
    },
    {
      q: "What is the limit of (1/x) as x approaches infinity?",
      options: ["1", "Infinity", "0", "-1"],
      correct: 2
    },
    {
      q: "What is the integral of 1/x dx?",
      options: ["ln|x| + C", "e^x + C", "x^2/2 + C", "log(x) + C"],
      correct: 0
    },
    {
      q: "Which of the following is the Power Rule for differentiation?",
      options: ["d/dx [x^n] = nx^(n-1)", "d/dx [x^n] = x^(n+1)/(n+1)", "d/dx [f(g(x))] = f'(g(x))g'(x)", "d/dx [uv] = uv' + vu'"],
      correct: 0
    }
  ];

  const [userAnswers, setUserAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (started && !finished && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setFinished(true);
    }
    return () => clearInterval(interval);
  }, [started, finished, timer]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectOption = (optionIndex: number) => {
    const newAnswers = [...userAnswers];
    newAnswers[currentQuestion] = optionIndex;
    setUserAnswers(newAnswers);
  };

  const goToNext = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setFinished(true);
    }
  };

  const goToPrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScore = () => {
    return userAnswers.reduce((acc, ans, idx) => {
      return ans === questions[idx].correct ? (acc as number) + 1 : acc;
    }, 0);
  };

  if (!started) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-6">
          <Card className="max-w-xl w-full rounded-[32px] shadow-2xl overflow-hidden border-none text-center">
            <CardHeader className="pt-12">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Clock className="w-10 h-10 text-primary" />
              </div>
              <CardTitle className="text-3xl font-headline">Calculus Mock Exam</CardTitle>
            </CardHeader>
            <CardContent className="pb-12 px-10">
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-muted/50 p-4 rounded-2xl">
                  <p className="text-xs text-muted-foreground uppercase font-bold mb-1">Duration</p>
                  <p className="font-bold">10 Minutes</p>
                </div>
                <div className="bg-muted/50 p-4 rounded-2xl">
                  <p className="text-xs text-muted-foreground uppercase font-bold mb-1">Questions</p>
                  <p className="font-bold">{questions.length} Items</p>
                </div>
              </div>
              <Button onClick={() => setStarted(true)} size="lg" className="w-full rounded-2xl h-14 text-lg font-bold shadow-xl">
                Start Exam
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  if (finished) {
    const finalScore = calculateScore() as number;
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-6">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <Card className="max-w-xl w-full rounded-[40px] shadow-2xl overflow-hidden border-none text-center p-12">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="text-4xl font-bold mb-4 font-headline">Exam Completed!</h2>
              <p className="text-muted-foreground mb-12 text-lg">You've successfully finished the Calculus practice set.</p>
              
              <div className="flex justify-center items-center gap-12 mb-12">
                <div>
                  <p className="text-4xl font-bold text-primary">{finalScore}/{questions.length}</p>
                  <p className="text-sm text-muted-foreground">Final Score</p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div>
                  <p className="text-4xl font-bold text-accent">{Math.round((finalScore / questions.length) * 100)}%</p>
                  <p className="text-sm text-muted-foreground">Accuracy</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="flex-1 rounded-2xl h-12 shadow-lg" onClick={() => window.location.reload()}>Try Again</Button>
                <Button variant="outline" className="flex-1 rounded-2xl h-12 border-2" onClick={() => window.location.href='/dashboard/student'}>Go to Dashboard</Button>
              </div>
            </Card>
          </motion.div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="glass sticky top-0 border-b px-6 py-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-4">
          <span className="font-bold text-primary">Calculus Hub</span>
          <div className="px-3 py-1 bg-primary/10 rounded-full text-xs font-bold text-primary">MCQ Mode</div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 font-mono font-bold text-xl">
             <Clock className="w-5 h-5 text-accent" /> {formatTime(timer)}
          </div>
          <Button variant="destructive" size="sm" onClick={() => setFinished(true)}>Submit Exam</Button>
        </div>
      </nav>

      <main className="flex-1 flex flex-col max-w-4xl mx-auto w-full p-6 pt-8">
        {/* Question Palette */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Question Navigation</span>
            <span className="text-sm font-bold text-primary">
              {userAnswers.filter(a => a !== null).length} of {questions.length} Answered
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentQuestion(i)}
                className={cn(
                  "w-10 h-10 rounded-xl font-bold text-sm transition-all flex items-center justify-center relative",
                  currentQuestion === i 
                    ? "bg-primary text-white ring-2 ring-primary ring-offset-2" 
                    : userAnswers[i] !== null
                      ? "bg-green-100 text-green-700 border-2 border-green-200"
                      : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary border-2 border-transparent"
                )}
              >
                {i + 1}
                {userAnswers[i] !== null && (
                  <div className="absolute -top-1 -right-1 bg-green-500 rounded-full p-0.5">
                    <Check className="w-2.5 h-2.5 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
             <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Question {currentQuestion + 1} of {questions.length}</span>
             <span className="text-xs font-bold text-primary">{Math.round(((currentQuestion + 1) / questions.length) * 100)}% Completed</span>
          </div>
          <Progress value={((currentQuestion + 1) / questions.length) * 100} className="h-2 rounded-full" />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1"
          >
            <h2 className="text-2xl font-bold font-body leading-snug mb-8">{questions[currentQuestion].q}</h2>
            
            <div className="grid grid-cols-1 gap-4 mb-8">
              {questions[currentQuestion].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleSelectOption(i)}
                  className={cn(
                    "flex items-center p-5 rounded-[20px] border-2 text-left transition-all group",
                    userAnswers[currentQuestion] === i 
                      ? 'border-primary bg-primary/5 shadow-md' 
                      : 'border-muted hover:border-primary/30 hover:bg-muted/30'
                  )}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 transition-colors",
                    userAnswers[currentQuestion] === i 
                      ? 'bg-primary text-white' 
                      : 'bg-muted text-muted-foreground group-hover:bg-primary/10'
                  )}>
                    {String.fromCharCode(65 + i)}
                  </div>
                  <span className="text-lg font-medium">{opt}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-auto pb-12 flex items-center justify-between gap-4">
          <Button 
            variant="outline"
            onClick={goToPrev}
            disabled={currentQuestion === 0}
            size="lg"
            className="rounded-full px-8 h-12 flex items-center gap-2 border-2"
          >
            <ChevronLeft className="w-5 h-5" /> Previous
          </Button>

          <Button 
            onClick={goToNext} 
            size="lg" 
            className="rounded-full px-10 h-14 text-lg font-bold flex items-center gap-2 shadow-xl"
          >
            {currentQuestion + 1 === questions.length ? "Finish Exam" : "Next Question"} <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </main>
    </div>
  );
}
