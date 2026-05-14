"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Clock, 
  CheckCircle, 
  ArrowRight, 
  Check, 
  ChevronLeft, 
  Settings2, 
  FileText, 
  Layers, 
  Camera, 
  X,
  Image as ImageIcon,
  Orbit
} from 'lucide-react';
import { cn } from '@/lib/utils';

type ExamMode = 'MCQ' | 'Written';

export default function ExamHubPage() {
  // State for Exam Setup
  const [phase, setPhase] = useState<'config' | 'ready' | 'exam' | 'result'>('config');
  const [examMode, setExamMode] = useState<ExamMode>('MCQ');
  const [questionCount, setQuestionCount] = useState(10);
  const [timeLimit, setTimeLimit] = useState(15); // minutes
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  
  // State for Exam Execution
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timer, setTimer] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(number | string | null)[]>([]);
  const [userImages, setUserImages] = useState<(string | null)[]>([]);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const topicsList = ["Fundamentals", "Advanced Theory", "Previous Year Qs", "Problem Solving", "Vocabulary", "Grammar"];

  // Mock Questions Generator (Dynamic based on count)
  const generateQuestions = (count: number, mode: ExamMode) => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      q: mode === 'MCQ' 
        ? `This is a sample MCQ question ${i + 1} for ${examMode} practice.`
        : `Please explain the concept related to topic ${i + 1} in detail. Use diagrams if necessary.`,
      options: mode === 'MCQ' ? ["Option A", "Option B", "Option C", "Option D"] : [],
      correct: mode === 'MCQ' ? Math.floor(Math.random() * 4) : null
    }));
  };

  const [questions, setQuestions] = useState<any[]>([]);

  useEffect(() => {
    if (phase === 'exam' && timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(interval);
    } else if (phase === 'exam' && timer === 0) {
      setPhase('result');
    }
  }, [phase, timer]);

  const handleStartExam = () => {
    const generated = generateQuestions(questionCount, examMode);
    setQuestions(generated);
    setUserAnswers(new Array(generated.length).fill(null));
    setUserImages(new Array(generated.length).fill(null));
    setTimer(timeLimit * 60);
    setPhase('exam');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSelectTopic = (topic: string) => {
    setSelectedTopics(prev => 
      prev.includes(topic) ? prev.filter(t => t !== topic) : [...prev, topic]
    );
  };

  const handleModeChange = (val: string) => setExamMode(val as ExamMode);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newImages = [...userImages];
        newImages[currentQuestion] = reader.result as string;
        setUserImages(newImages);
      };
      reader.readAsDataURL(file);
    }
  };

  if (phase === 'config') {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-6 py-12 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-primary/10 p-4 rounded-3xl shadow-inner backdrop-blur-md">
                <Settings2 className="w-10 h-10 text-primary" />
              </div>
              <div>
                <h1 className="text-4xl font-bold font-headline">Session Configuration</h1>
                <p className="text-muted-foreground text-lg">Personalize your EduOrbit experience</p>
              </div>
            </div>

            <Card className="rounded-[40px] border-none shadow-2xl glass overflow-hidden">
              <CardContent className="p-10 space-y-10">
                {/* Mode Selection */}
                <section>
                  <Label className="text-xl font-bold mb-6 block">Select Assessment Type</Label>
                  <RadioGroup 
                    defaultValue="MCQ" 
                    onValueChange={handleModeChange}
                    className="grid grid-cols-2 gap-6"
                  >
                    <motion.div whileHover={{ scale: 1.02 }} className={cn(
                      "flex flex-col items-center gap-4 p-8 rounded-[32px] border-2 transition-all cursor-pointer relative overflow-hidden",
                      examMode === 'MCQ' ? "border-primary bg-primary/5 shadow-xl shadow-primary/10" : "border-muted hover:border-primary/30"
                    )}>
                      <RadioGroupItem value="MCQ" id="mcq" className="sr-only" />
                      <Label htmlFor="mcq" className="flex flex-col items-center cursor-pointer">
                        <CheckCircle className={cn("w-10 h-10 mb-3", examMode === 'MCQ' ? "text-primary" : "text-muted-foreground")} />
                        <span className="font-bold text-2xl">MCQ Mode</span>
                        <span className="text-sm text-muted-foreground">Real-time AI evaluation</span>
                      </Label>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.02 }} className={cn(
                      "flex flex-col items-center gap-4 p-8 rounded-[32px] border-2 transition-all cursor-pointer relative overflow-hidden",
                      examMode === 'Written' ? "border-primary bg-primary/5 shadow-xl shadow-primary/10" : "border-muted hover:border-primary/30"
                    )}>
                      <RadioGroupItem value="Written" id="written" className="sr-only" />
                      <Label htmlFor="written" className="flex flex-col items-center cursor-pointer">
                        <FileText className={cn("w-10 h-10 mb-3", examMode === 'Written' ? "text-primary" : "text-muted-foreground")} />
                        <span className="font-bold text-2xl">Written Mode</span>
                        <span className="text-sm text-muted-foreground">Descriptive & Image support</span>
                      </Label>
                    </motion.div>
                  </RadioGroup>
                </section>

                {/* Topics */}
                <section>
                  <Label className="text-xl font-bold mb-6 block">Choose Focus Areas</Label>
                  <div className="flex flex-wrap gap-3">
                    {topicsList.map(topic => (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        key={topic}
                        onClick={() => handleSelectTopic(topic)}
                        className={cn(
                          "px-6 py-2.5 rounded-full text-sm font-bold border-2 transition-all shadow-sm",
                          selectedTopics.includes(topic)
                            ? "bg-primary border-primary text-white shadow-primary/20"
                            : "border-muted text-muted-foreground hover:border-primary/50"
                        )}
                      >
                        {topic}
                      </motion.button>
                    ))}
                  </div>
                </section>

                {/* Question Quantity */}
                <section>
                  <div className="flex justify-between items-center mb-6">
                    <Label className="text-xl font-bold">Question Volume</Label>
                    <span className="bg-primary text-white px-4 py-1 rounded-full font-bold shadow-lg shadow-primary/20">{questionCount}</span>
                  </div>
                  <Slider 
                    value={[questionCount]} 
                    min={5} 
                    max={50} 
                    step={5} 
                    onValueChange={(val) => setQuestionCount(val[0])}
                  />
                </section>

                {/* Timer */}
                <section>
                  <div className="flex justify-between items-center mb-6">
                    <Label className="text-xl font-bold">Time Investment (Minutes)</Label>
                    <span className="bg-accent text-white px-4 py-1 rounded-full font-bold shadow-lg shadow-accent/20">{timeLimit}m</span>
                  </div>
                  <Slider 
                    value={[timeLimit]} 
                    min={5} 
                    max={120} 
                    step={5} 
                    onValueChange={(val) => setTimeLimit(val[0])}
                  />
                </section>

                <Button onClick={handleStartExam} className="w-full h-16 rounded-[24px] text-xl font-bold shadow-2xl shadow-primary/30 transform transition hover:scale-[1.01]">
                  Launch Session <ArrowRight className="ml-2 w-6 h-6" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </main>
      </div>
    );
  }

  if (phase === 'result') {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateX: 20 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            className="max-w-xl w-full"
          >
            <Card className="rounded-[48px] shadow-2xl glass text-center p-16 relative overflow-hidden">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-20 -right-20 w-64 h-64 bg-primary/5 rounded-full border border-primary/10"
              />
              
              <div className="w-24 h-24 bg-green-100 rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-inner">
                <CheckCircle className="w-14 h-14 text-green-600" />
              </div>
              <h2 className="text-5xl font-bold mb-4 font-headline">Submission Complete</h2>
              <p className="text-muted-foreground mb-10 text-xl">
                {examMode === 'MCQ' 
                  ? "Your performance has been processed by Orbit AI." 
                  : "Descriptive answers are being analyzed."}
              </p>
              
              {examMode === 'MCQ' && (
                <div className="flex justify-center items-center gap-12 mb-12">
                  <div className="text-center">
                    <p className="text-5xl font-extrabold text-primary">8/10</p>
                    <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mt-2">Score</p>
                  </div>
                  <div className="w-px h-16 bg-muted-foreground/10" />
                  <div className="text-center">
                    <p className="text-5xl font-extrabold text-accent">80%</p>
                    <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mt-2">Accuracy</p>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-6">
                <Button className="flex-1 rounded-2xl h-14 text-lg font-bold shadow-xl shadow-primary/20" onClick={() => setPhase('config')}>New Practice</Button>
                <Button variant="outline" className="flex-1 rounded-2xl h-14 text-lg font-bold border-2" onClick={() => window.location.href='/dashboard/student'}>Dashboard</Button>
              </div>
            </Card>
          </motion.div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="glass sticky top-0 border-b px-6 py-4 flex items-center justify-between z-50">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Orbit className="w-6 h-6 text-primary animate-spin-slow" />
            <span className="font-bold text-xl text-primary font-headline">EduOrbit Engine</span>
          </div>
          <div className="px-4 py-1 bg-primary/10 rounded-full text-xs font-bold text-primary shadow-sm">{examMode} Mode</div>
        </div>
        <div className="flex items-center gap-8">
          <motion.div 
            animate={{ scale: timer < 60 ? [1, 1.1, 1] : 1 }}
            transition={{ duration: 1, repeat: timer < 60 ? Infinity : 0 }}
            className={cn("flex items-center gap-3 font-mono font-bold text-2xl px-4 py-1.5 rounded-2xl", timer < 60 ? "bg-destructive/10 text-destructive" : "bg-muted text-foreground")}
          >
             <Clock className="w-6 h-6 text-accent" /> {formatTime(timer)}
          </motion.div>
          <Button variant="destructive" className="rounded-xl shadow-lg shadow-destructive/20 h-12 px-6 font-bold" onClick={() => setPhase('result')}>Submit Now</Button>
        </div>
      </nav>

      <main className="flex-1 flex flex-col max-w-5xl mx-auto w-full p-8 pt-12">
        {/* Navigation Palette */}
        <div className="mb-10 p-2 glass rounded-[24px]">
          <div className="flex flex-wrap gap-2.5">
            {questions.map((_, i) => (
              <motion.button
                whileHover={{ y: -5 }}
                key={i}
                onClick={() => setCurrentQuestion(i)}
                className={cn(
                  "w-12 h-12 rounded-2xl font-bold text-base transition-all flex items-center justify-center relative shadow-sm",
                  currentQuestion === i 
                    ? "bg-primary text-white ring-4 ring-primary/20 shadow-xl shadow-primary/30" 
                    : userAnswers[i] !== null || userImages[i] !== null
                      ? "bg-green-100 text-green-700 border-2 border-green-200"
                      : "bg-muted/50 text-muted-foreground hover:bg-primary/10 hover:text-primary"
                )}
              >
                {i + 1}
                {(userAnswers[i] !== null || userImages[i] !== null) && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-green-500 rounded-full p-1 text-white shadow-md">
                    <Check className="w-full h-full" />
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="mb-10 space-y-3">
          <div className="flex justify-between items-center">
             <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Question {currentQuestion + 1} of {questions.length}</span>
             <span className="text-sm font-bold text-primary bg-primary/5 px-3 py-1 rounded-lg">{Math.round(((currentQuestion + 1) / questions.length) * 100)}% Progress</span>
          </div>
          <Progress value={((currentQuestion + 1) / questions.length) * 100} className="h-3 rounded-full bg-muted shadow-inner" />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 40, rotateY: 10 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            exit={{ opacity: 0, x: -40, rotateY: -10 }}
            className="flex-1 perspective-1000"
          >
            <div className="p-10 glass rounded-[40px] shadow-2xl border-none min-h-[400px]">
              <h2 className="text-3xl font-bold font-body leading-tight mb-12">{questions[currentQuestion]?.q}</h2>
              
              {examMode === 'MCQ' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {questions[currentQuestion]?.options.map((opt: string, i: number) => (
                    <motion.button
                      whileHover={{ scale: 1.02, translateZ: 20 }}
                      whileTap={{ scale: 0.98 }}
                      key={i}
                      onClick={() => {
                        const newAns = [...userAnswers];
                        newAns[currentQuestion] = i;
                        setUserAnswers(newAns);
                      }}
                      className={cn(
                        "flex items-center p-6 rounded-[28px] border-2 text-left transition-all shadow-sm",
                        userAnswers[currentQuestion] === i 
                          ? 'border-primary bg-primary/5 shadow-xl shadow-primary/10' 
                          : 'border-muted hover:border-primary/30 glass'
                      )}
                    >
                      <div className={cn(
                        "w-10 h-10 rounded-2xl flex items-center justify-center font-bold mr-5 shadow-inner",
                        userAnswers[currentQuestion] === i ? 'bg-primary text-white shadow-primary/20' : 'bg-muted text-muted-foreground'
                      )}>
                        {String.fromCharCode(65 + i)}
                      </div>
                      <span className="text-xl font-bold">{opt}</span>
                    </motion.button>
                  ))}
                </div>
              ) : (
                <div className="space-y-8">
                  <div className="space-y-3">
                    <Label className="text-sm font-bold text-muted-foreground uppercase tracking-wider ml-2">Response Interface</Label>
                    <Textarea 
                      placeholder="Synthesize your comprehensive response here..." 
                      className="min-h-[300px] rounded-[32px] p-8 text-xl border-2 glass shadow-inner focus:ring-4 focus:ring-primary/10 transition-all"
                      value={userAnswers[currentQuestion] as string || ''}
                      onChange={(e) => {
                        const newAns = [...userAnswers];
                        newAns[currentQuestion] = e.target.value;
                        setUserAnswers(newAns);
                      }}
                    />
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <Label className="text-sm font-bold text-muted-foreground uppercase tracking-wider ml-2">Evidence & Note Captures</Label>
                      <Button 
                        variant="outline" 
                        onClick={() => fileInputRef.current?.click()}
                        className="rounded-full border-2 gap-3 h-12 px-6 shadow-md hover:shadow-xl transition-all"
                      >
                        <Camera className="w-5 h-5 text-primary" /> Upload Photo
                      </Button>
                    </div>
                    
                    <input 
                      type="file" 
                      className="hidden" 
                      ref={fileInputRef} 
                      accept="image/*" 
                      onChange={handleImageUpload}
                    />

                    {userImages[currentQuestion] && (
                      <motion.div 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="relative w-full max-w-md aspect-video bg-muted rounded-[32px] overflow-hidden border-4 border-primary/20 shadow-2xl group"
                      >
                        <img src={userImages[currentQuestion]!} alt="Evidence Capture" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Button 
                            variant="destructive" 
                            size="icon"
                            onClick={() => {
                              const nextImages = [...userImages];
                              nextImages[currentQuestion] = null;
                              setUserImages(nextImages);
                            }}
                            className="rounded-full shadow-2xl"
                          >
                            <X className="w-6 h-6" />
                          </Button>
                        </div>
                        <div className="absolute bottom-4 left-4 glass px-4 py-2 rounded-2xl backdrop-blur-xl text-xs font-bold shadow-lg">
                          Digital Scan Captured
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 pb-16 flex items-center justify-between gap-6">
          <Button 
            variant="outline"
            onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
            disabled={currentQuestion === 0}
            className="rounded-full px-10 h-14 text-lg font-bold border-2 backdrop-blur-sm"
          >
            <ChevronLeft className="w-6 h-6 mr-2" /> Back
          </Button>

          <Button 
            onClick={() => {
              if (currentQuestion + 1 < questions.length) {
                setCurrentQuestion(prev => prev + 1);
              } else {
                setPhase('result');
              }
            }} 
            className="rounded-full px-12 h-16 text-xl font-bold flex items-center gap-3 shadow-2xl shadow-primary/30 transform transition hover:scale-[1.05]"
          >
            {currentQuestion + 1 === questions.length ? "Submit Exam" : "Proceed"} <ArrowRight className="w-6 h-6" />
          </Button>
        </div>
      </main>
    </div>
  );
}
