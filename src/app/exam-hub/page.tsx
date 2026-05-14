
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
  Image as ImageIcon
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
      // Simulate base64 for preview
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
              <div className="bg-primary/10 p-3 rounded-2xl">
                <Settings2 className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold font-headline">Exam Configuration</h1>
                <p className="text-muted-foreground">Customize your practice session</p>
              </div>
            </div>

            <Card className="rounded-[32px] border-none shadow-2xl overflow-hidden">
              <CardContent className="p-8 space-y-10">
                {/* Mode Selection */}
                <section>
                  <Label className="text-lg font-bold mb-4 block">Select Exam Type</Label>
                  <RadioGroup 
                    defaultValue="MCQ" 
                    onValueChange={handleModeChange}
                    className="grid grid-cols-2 gap-4"
                  >
                    <div className={cn(
                      "flex flex-col items-center gap-3 p-6 rounded-2xl border-2 transition-all cursor-pointer",
                      examMode === 'MCQ' ? "border-primary bg-primary/5" : "border-muted hover:border-primary/30"
                    )}>
                      <RadioGroupItem value="MCQ" id="mcq" className="sr-only" />
                      <Label htmlFor="mcq" className="flex flex-col items-center cursor-pointer">
                        <CheckCircle className={cn("w-8 h-8 mb-2", examMode === 'MCQ' ? "text-primary" : "text-muted-foreground")} />
                        <span className="font-bold text-lg">MCQ Mode</span>
                        <span className="text-xs text-muted-foreground">Automated grading</span>
                      </Label>
                    </div>
                    <div className={cn(
                      "flex flex-col items-center gap-3 p-6 rounded-2xl border-2 transition-all cursor-pointer",
                      examMode === 'Written' ? "border-primary bg-primary/5" : "border-muted hover:border-primary/30"
                    )}>
                      <RadioGroupItem value="Written" id="written" className="sr-only" />
                      <Label htmlFor="written" className="flex flex-col items-center cursor-pointer">
                        <FileText className={cn("w-8 h-8 mb-2", examMode === 'Written' ? "text-primary" : "text-muted-foreground")} />
                        <span className="font-bold text-lg">Written Mode</span>
                        <span className="text-xs text-muted-foreground">Descriptive answers</span>
                      </Label>
                    </div>
                  </RadioGroup>
                </section>

                {/* Topics */}
                <section>
                  <Label className="text-lg font-bold mb-4 block">Select Topics</Label>
                  <div className="flex flex-wrap gap-2">
                    {topicsList.map(topic => (
                      <button
                        key={topic}
                        onClick={() => handleSelectTopic(topic)}
                        className={cn(
                          "px-4 py-2 rounded-full text-sm font-medium border-2 transition-all",
                          selectedTopics.includes(topic)
                            ? "bg-primary border-primary text-white shadow-lg"
                            : "border-muted text-muted-foreground hover:border-primary/50"
                        )}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </section>

                {/* Question Quantity */}
                <section>
                  <div className="flex justify-between items-center mb-4">
                    <Label className="text-lg font-bold">Number of Questions</Label>
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-bold">{questionCount}</span>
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
                  <div className="flex justify-between items-center mb-4">
                    <Label className="text-lg font-bold">Time Limit (Minutes)</Label>
                    <span className="bg-accent/10 text-accent px-3 py-1 rounded-full font-bold">{timeLimit}m</span>
                  </div>
                  <Slider 
                    value={[timeLimit]} 
                    min={5} 
                    max={120} 
                    step={5} 
                    onValueChange={(val) => setTimeLimit(val[0])}
                  />
                </section>

                <Button onClick={handleStartExam} className="w-full h-14 rounded-2xl text-lg font-bold shadow-xl">
                  Proceed to Exam <ArrowRight className="ml-2 w-5 h-5" />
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
          <Card className="max-w-xl w-full rounded-[40px] shadow-2xl border-none text-center p-12">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-4xl font-bold mb-4 font-headline">Exam Submitted!</h2>
            <p className="text-muted-foreground mb-8 text-lg">
              {examMode === 'MCQ' 
                ? "Your results are ready for review." 
                : "Your written answers have been submitted for evaluation."}
            </p>
            
            {examMode === 'MCQ' && (
              <div className="flex justify-center items-center gap-12 mb-12">
                <div>
                  <p className="text-4xl font-bold text-primary">8/10</p>
                  <p className="text-sm text-muted-foreground">Score</p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div>
                  <p className="text-4xl font-bold text-accent">80%</p>
                  <p className="text-sm text-muted-foreground">Accuracy</p>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="flex-1 rounded-2xl h-12 shadow-lg" onClick={() => setPhase('config')}>New Config</Button>
              <Button variant="outline" className="flex-1 rounded-2xl h-12 border-2" onClick={() => window.location.href='/dashboard/student'}>Go to Dashboard</Button>
            </div>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="glass sticky top-0 border-b px-6 py-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-4">
          <span className="font-bold text-primary">Lumina Exam Engine</span>
          <div className="px-3 py-1 bg-primary/10 rounded-full text-xs font-bold text-primary">{examMode} Mode</div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 font-mono font-bold text-xl">
             <Clock className="w-5 h-5 text-accent" /> {formatTime(timer)}
          </div>
          <Button variant="destructive" size="sm" onClick={() => setPhase('result')}>Submit Exam</Button>
        </div>
      </nav>

      <main className="flex-1 flex flex-col max-w-4xl mx-auto w-full p-6 pt-8">
        {/* Navigation Palette */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2">
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentQuestion(i)}
                className={cn(
                  "w-10 h-10 rounded-xl font-bold text-sm transition-all flex items-center justify-center relative",
                  currentQuestion === i 
                    ? "bg-primary text-white ring-2 ring-primary ring-offset-2 shadow-lg" 
                    : userAnswers[i] !== null || userImages[i] !== null
                      ? "bg-green-100 text-green-700 border-2 border-green-200"
                      : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                )}
              >
                {i + 1}
                {(userAnswers[i] !== null || userImages[i] !== null) && (
                  <Check className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full p-0.5 text-white" />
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
            <h2 className="text-2xl font-bold font-body leading-snug mb-8">{questions[currentQuestion]?.q}</h2>
            
            {examMode === 'MCQ' ? (
              <div className="grid grid-cols-1 gap-4 mb-8">
                {questions[currentQuestion]?.options.map((opt: string, i: number) => (
                  <button
                    key={i}
                    onClick={() => {
                      const newAns = [...userAnswers];
                      newAns[currentQuestion] = i;
                      setUserAnswers(newAns);
                    }}
                    className={cn(
                      "flex items-center p-5 rounded-[20px] border-2 text-left transition-all group",
                      userAnswers[currentQuestion] === i 
                        ? 'border-primary bg-primary/5 shadow-md' 
                        : 'border-muted hover:border-primary/30'
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4",
                      userAnswers[currentQuestion] === i ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'
                    )}>
                      {String.fromCharCode(65 + i)}
                    </div>
                    <span className="text-lg font-medium">{opt}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-6 mb-8">
                <div className="space-y-2">
                  <Label className="text-sm font-bold text-muted-foreground uppercase">Your Answer</Label>
                  <Textarea 
                    placeholder="Type your detailed answer here..." 
                    className="min-h-[250px] rounded-2xl p-6 text-lg border-2"
                    value={userAnswers[currentQuestion] as string || ''}
                    onChange={(e) => {
                      const newAns = [...userAnswers];
                      newAns[currentQuestion] = e.target.value;
                      setUserAnswers(newAns);
                    }}
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-bold text-muted-foreground uppercase">Attachments</Label>
                    <Button 
                      variant="outline" 
                      onClick={() => fileInputRef.current?.click()}
                      className="rounded-full border-2 gap-2"
                    >
                      <Camera className="w-4 h-4" /> Upload Note Photo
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
                    <div className="relative w-full max-w-sm aspect-video bg-muted rounded-2xl overflow-hidden border-2 border-primary/20 shadow-lg">
                      <img src={userImages[currentQuestion]!} alt="Submitted note" className="w-full h-full object-cover" />
                      <button 
                        onClick={() => {
                          const nextImages = [...userImages];
                          nextImages[currentQuestion] = null;
                          setUserImages(nextImages);
                        }}
                        className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full shadow-lg"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <div className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] px-2 py-1 rounded-lg backdrop-blur-md">
                        Handwritten Note Captured
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-auto pb-12 flex items-center justify-between gap-4">
          <Button 
            variant="outline"
            onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
            disabled={currentQuestion === 0}
            size="lg"
            className="rounded-full px-8 h-12 border-2"
          >
            <ChevronLeft className="w-5 h-5" /> Previous
          </Button>

          <Button 
            onClick={() => {
              if (currentQuestion + 1 < questions.length) {
                setCurrentQuestion(prev => prev + 1);
              } else {
                setPhase('result');
              }
            }} 
            size="lg" 
            className="rounded-full px-10 h-14 text-lg font-bold flex items-center gap-2 shadow-xl"
          >
            {currentQuestion + 1 === questions.length ? "Submit Exam" : "Next Question"} <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </main>
    </div>
  );
}
