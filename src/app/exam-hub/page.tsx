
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
import { useApp } from '@/context/app-context';
import { 
  Clock, 
  CheckCircle, 
  ArrowRight, 
  Check, 
  ChevronLeft, 
  Settings2, 
  FileText, 
  X,
  Camera,
  Orbit,
  LayoutGrid
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { getQuestionsForSelection } from '@/lib/sample-questions';

type ExamMode = 'MCQ' | 'Written';

export default function ExamHubPage() {
  const { examSelection } = useApp();
  
  // State for Exam Setup
  const [phase, setPhase] = useState<'config' | 'ready' | 'exam' | 'result'>('config');
  const [examMode, setExamMode] = useState<ExamMode>('MCQ');
  const [questionCount, setQuestionCount] = useState(10);
  const [timeLimit, setTimeLimit] = useState(15);
  
  // State for Exam Execution
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timer, setTimer] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(number | string | null)[]>([]);
  const [userImages, setUserImages] = useState<(string | null)[]>([]);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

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
    let baseQuestions = [];
    if (examSelection) {
      baseQuestions = getQuestionsForSelection(examSelection.category, examSelection.subject);
    }
    
    // Fill up with mock questions if not enough samples
    const finalQuestions = [...baseQuestions];
    while (finalQuestions.length < questionCount) {
      finalQuestions.push({
        id: `mock-${finalQuestions.length}`,
        q: examMode === 'MCQ' 
          ? `[Mock] Practice question for ${examSelection?.subject || 'General'} Topic #${finalQuestions.length + 1}.`
          : `[Mock] Discuss the implications of ${examSelection?.subject || 'General'} Topic #${finalQuestions.length + 1}.`,
        options: examMode === 'MCQ' ? ["Option A", "Option B", "Option C", "Option D"] : [],
        correct: Math.floor(Math.random() * 4)
      });
    }

    setQuestions(finalQuestions.slice(0, questionCount));
    setUserAnswers(new Array(questionCount).fill(null));
    setUserImages(new Array(questionCount).fill(null));
    setTimer(timeLimit * 60);
    setPhase('exam');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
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

  const answeredCount = userAnswers.filter(a => a !== null && a !== '').length;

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
                <p className="text-muted-foreground text-lg">
                  {examSelection ? `${examSelection.category} > ${examSelection.subject}` : 'Setup your practice session'}
                </p>
              </div>
            </div>

            <Card className="rounded-[40px] border-none shadow-2xl glass overflow-hidden">
              <CardContent className="p-10 space-y-10">
                <section>
                  <Label className="text-xl font-bold mb-6 block">Select Assessment Type</Label>
                  <RadioGroup defaultValue="MCQ" onValueChange={handleModeChange} className="grid grid-cols-2 gap-6">
                    <motion.div whileHover={{ scale: 1.02 }} className={cn(
                      "flex flex-col items-center gap-4 p-8 rounded-[32px] border-2 transition-all cursor-pointer relative overflow-hidden",
                      examMode === 'MCQ' ? "border-primary bg-primary/5 shadow-xl shadow-primary/10" : "border-muted hover:border-primary/30"
                    )}>
                      <RadioGroupItem value="MCQ" id="mcq" className="sr-only" />
                      <Label htmlFor="mcq" className="flex flex-col items-center cursor-pointer">
                        <CheckCircle className={cn("w-10 h-10 mb-3", examMode === 'MCQ' ? "text-primary" : "text-muted-foreground")} />
                        <span className="font-bold text-2xl">MCQ Mode</span>
                        <span className="text-sm text-muted-foreground">Automated Analysis</span>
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
                        <span className="text-sm text-muted-foreground">Handwriting Upload</span>
                      </Label>
                    </motion.div>
                  </RadioGroup>
                </section>

                <section>
                  <div className="flex justify-between items-center mb-6">
                    <Label className="text-xl font-bold">Number of Questions</Label>
                    <span className="bg-primary text-white px-4 py-1 rounded-full font-bold">{questionCount}</span>
                  </div>
                  <Slider value={[questionCount]} min={5} max={30} step={5} onValueChange={(val) => setQuestionCount(val[0])} />
                </section>

                <section>
                  <div className="flex justify-between items-center mb-6">
                    <Label className="text-xl font-bold">Time Limit (Minutes)</Label>
                    <span className="bg-accent text-white px-4 py-1 rounded-full font-bold">{timeLimit}m</span>
                  </div>
                  <Slider value={[timeLimit]} min={5} max={60} step={5} onValueChange={(val) => setTimeLimit(val[0])} />
                </section>

                <Button onClick={handleStartExam} className="w-full h-16 rounded-[24px] text-xl font-bold shadow-2xl shadow-primary/30">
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
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-xl w-full">
            <Card className="rounded-[48px] shadow-2xl glass text-center p-16">
              <div className="w-24 h-24 bg-green-100 rounded-[32px] flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="w-14 h-14 text-green-600" />
              </div>
              <h2 className="text-5xl font-bold mb-4 font-headline">Exam Completed</h2>
              <p className="text-muted-foreground mb-10 text-xl">Your answers have been securely submitted for AI evaluation.</p>
              
              <div className="flex flex-col sm:flex-row gap-6">
                <Button className="flex-1 rounded-2xl h-14 text-lg font-bold" onClick={() => setPhase('config')}>New Practice</Button>
                <Button variant="outline" className="flex-1 rounded-2xl h-14 text-lg font-bold" onClick={() => window.location.href='/dashboard/student'}>Dashboard</Button>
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
          <div className="px-4 py-1 bg-primary/10 rounded-full text-xs font-bold text-primary">{examSelection?.subject || 'Practice'}</div>
        </div>
        <div className="flex items-center gap-8">
          <div className={cn("flex items-center gap-3 font-mono font-bold text-2xl px-4 py-1.5 rounded-2xl bg-muted")}>
             <Clock className="w-6 h-6 text-accent" /> {formatTime(timer)}
          </div>
          <Button variant="destructive" className="rounded-xl h-12 px-6 font-bold" onClick={() => setPhase('result')}>Submit</Button>
        </div>
      </nav>

      <main className="flex-1 container mx-auto px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Main Question Area */}
          <div className="flex-1 space-y-8">
            <div className="space-y-3">
              <div className="flex justify-between text-sm font-bold text-muted-foreground px-1">
                <span>Progress</span>
                <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
              </div>
              <Progress value={((currentQuestion + 1) / questions.length) * 100} className="h-3 rounded-full" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={currentQuestion} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <Card className="p-10 glass rounded-[40px] shadow-2xl min-h-[450px] border-none">
                  <h2 className="text-3xl font-bold font-body leading-tight mb-12">{questions[currentQuestion]?.q}</h2>
                  
                  {examMode === 'MCQ' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {questions[currentQuestion]?.options?.map((opt: string, i: number) => (
                        <button
                          key={i}
                          onClick={() => {
                            const newAns = [...userAnswers];
                            newAns[currentQuestion] = i;
                            setUserAnswers(newAns);
                          }}
                          className={cn(
                            "flex items-center p-6 rounded-[28px] border-2 text-left transition-all group",
                            userAnswers[currentQuestion] === i ? 'border-primary bg-primary/5' : 'border-muted glass hover:border-primary/50'
                          )}
                        >
                          <div className={cn(
                            "w-10 h-10 rounded-2xl flex items-center justify-center font-bold mr-5 transition-colors", 
                            userAnswers[currentQuestion] === i ? 'bg-primary text-white' : 'bg-muted group-hover:bg-primary/20 group-hover:text-primary'
                          )}>
                            {String.fromCharCode(65 + i)}
                          </div>
                          <span className="text-xl font-bold">{opt}</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-8">
                      <Textarea 
                        placeholder="Type your answer here..." 
                        className="min-h-[250px] rounded-[32px] p-8 text-xl border-2 glass shadow-inner"
                        value={userAnswers[currentQuestion] as string || ''}
                        onChange={(e) => {
                          const newAns = [...userAnswers];
                          newAns[currentQuestion] = e.target.value;
                          setUserAnswers(newAns);
                        }}
                      />
                      <div className="flex items-center justify-between">
                        <Button variant="outline" onClick={() => fileInputRef.current?.click()} className="rounded-full gap-3 h-12 px-6 border-2">
                          <Camera className="w-5 h-5 text-primary" /> Upload Handwriting Photo
                        </Button>
                        <input type="file" className="hidden" ref={fileInputRef} accept="image/*" onChange={handleImageUpload} />
                        {userImages[currentQuestion] && <div className="text-sm font-bold text-green-600 flex items-center gap-2"><Check className="w-4 h-4" /> Image Uploaded</div>}
                      </div>
                    </div>
                  )}
                </Card>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between pt-4">
              <Button variant="outline" onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))} disabled={currentQuestion === 0} className="rounded-full px-10 h-14 font-bold border-2">
                <ChevronLeft className="w-6 h-6 mr-2" /> Previous
              </Button>
              <Button 
                onClick={() => {
                  if (currentQuestion + 1 < questions.length) setCurrentQuestion(prev => prev + 1);
                  else setPhase('result');
                }} 
                className="rounded-full px-12 h-16 text-xl font-bold shadow-2xl"
              >
                {currentQuestion + 1 === questions.length ? "Finish Exam" : "Next Question"} <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
            </div>
          </div>

          {/* Right Sidebar: Question Palette */}
          <aside className="w-full lg:w-80 shrink-0">
            <Card className="rounded-[32px] glass sticky top-28 border-none shadow-xl overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2 mb-1">
                  <LayoutGrid className="w-5 h-5 text-primary" />
                  <CardTitle className="text-lg font-headline">Question Navigator</CardTitle>
                </div>
                <CardDescription className="flex justify-between items-center">
                  <span>Answered: {answeredCount}/{questions.length}</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-2.5">
                  {questions.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentQuestion(i)}
                      className={cn(
                        "w-full aspect-square rounded-xl font-bold text-sm transition-all flex items-center justify-center relative shadow-sm border-2",
                        currentQuestion === i 
                          ? "bg-primary text-white border-primary ring-4 ring-primary/20 scale-110 z-10" 
                          : (userAnswers[i] !== null && userAnswers[i] !== '') || userImages[i] !== null
                            ? "bg-green-100 text-green-700 border-green-200"
                            : "bg-muted/50 text-muted-foreground border-transparent hover:border-primary/30"
                      )}
                    >
                      {i + 1}
                      {((userAnswers[i] !== null && userAnswers[i] !== '') || userImages[i] !== null) && currentQuestion !== i && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center text-white border border-white">
                          <Check className="w-2.5 h-2.5" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                <div className="mt-8 space-y-3 pt-6 border-t border-muted-foreground/10">
                  <div className="flex items-center gap-3 text-xs font-semibold text-muted-foreground">
                    <div className="w-4 h-4 rounded-md bg-primary" />
                    <span>Current Question</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-semibold text-muted-foreground">
                    <div className="w-4 h-4 rounded-md bg-green-100 border border-green-200" />
                    <span>Answered</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-semibold text-muted-foreground">
                    <div className="w-4 h-4 rounded-md bg-muted/50" />
                    <span>Unanswered</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}
