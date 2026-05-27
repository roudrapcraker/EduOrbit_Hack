
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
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
  Camera,
  Orbit,
  LayoutGrid,
  Zap,
  Trophy,
  CheckCircle2,
  XCircle,
  Loader2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { getQuestionsForSelection } from '@/lib/sample-questions';
import { createWorker } from 'tesseract.js';
import toast from 'react-hot-toast';

export default function ExamHubPage() {
  const { examSelection, examConfig, setExamConfig, language } = useApp();
  
  const [phase, setPhase] = useState<'config' | 'ready' | 'exam' | 'result'>('config');
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timer, setTimer] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(number | string | null)[]>([]);
  const [userImages, setUserImages] = useState<(string | null)[]>([]);
  const [showOnlyAnswers, setShowOnlyAnswers] = useState(false);
  const [isProcessingOcr, setIsProcessingOcr] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (phase === 'exam' && timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(interval);
    } else if (phase === 'exam' && timer === 0) {
      handleFinalSubmission();
    }
  }, [phase, timer]);

  const handleStartExam = () => {
    let baseQuestions = [];
    if (examSelection) {
      baseQuestions = getQuestionsForSelection(
        examSelection.category, 
        examSelection.subject, 
        examSelection.class,
        examSelection.topics,
        examConfig.count,
        examConfig.mode
      );
    }
    
    let finalQuestions = [...baseQuestions];
    
    while (finalQuestions.length < examConfig.count && finalQuestions.length < 100) {
      const subj = examSelection?.subject || 'General Topic';
      const topicLabel = examSelection?.topics && examSelection.topics.length > 0 
        ? examSelection.topics[finalQuestions.length % examSelection.topics.length]
        : 'Core Concepts';
      
      finalQuestions.push({
        id: `ai-${finalQuestions.length}`,
        q: examConfig.mode === 'MCQ' 
          ? `[AI Practice] Which of the following is a fundamental principle of ${subj} as discussed in "${topicLabel}"?`
          : `[AI Practice] Discuss the core concepts of ${subj} with respect to the section on "${topicLabel}".`,
        options: examConfig.mode === 'MCQ' ? ["Standard Approach", "Alternative Theory", "Empirical Evidence", "Integrated Model"] : [],
        correct: 0,
        correctAnswer: `A comprehensive answer for ${subj} requires detailed analysis of ${topicLabel}.`,
        explanation: `EduOrbit Tip: Review the specific sub-topics in ${topicLabel} to master this area.`,
        topic: topicLabel,
        type: examConfig.mode
      });
    }

    const sliced = finalQuestions.slice(0, examConfig.count);
    setQuestions(sliced);
    setUserAnswers(new Array(sliced.length).fill(null));
    setUserImages(new Array(sliced.length).fill(null));
    setTimer(examConfig.timeLimit * 60);
    setPhase('exam');
    setCurrentQuestion(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsProcessingOcr(true);
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result as string;
        const newImages = [...userImages];
        newImages[currentQuestion] = base64;
        setUserImages(newImages);

        // Perform OCR
        try {
          const worker = await createWorker('eng+ben');
          const { data: { text } } = await worker.recognize(base64);
          await worker.terminate();
          
          if (text.trim()) {
            const newAns = [...userAnswers];
            newAns[currentQuestion] = text.trim();
            setUserAnswers(newAns);
            toast.success(language === 'en' ? "Text extracted from image!" : "ছবি থেকে টেক্সট বের করা হয়েছে!");
          }
        } catch (err) {
          console.error("OCR Error:", err);
          toast.error(language === 'en' ? "Failed to read text from image" : "ছবি থেকে টেক্সট পড়তে ব্যর্থ হয়েছে");
        } finally {
          setIsProcessingOcr(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFinalSubmission = () => {
    setPhase('result');
  };

  const calculateScore = () => {
    if (examConfig.mode !== 'MCQ') {
      // For written, we'll do a basic matching check
      let score = 0;
      questions.forEach((q, i) => {
        const userAns = (userAnswers[i] as string || '').toLowerCase().trim();
        const correctAns = (q.correctAnswer || '').toLowerCase().trim();
        if (userAns && (userAns.includes(correctAns) || correctAns.includes(userAns))) {
          score++;
        }
      });
      return score;
    }
    let score = 0;
    questions.forEach((q, i) => {
      if (userAnswers[i] === q.correct) score++;
    });
    return score;
  };

  const answeredCount = userAnswers.filter(a => a !== null && a !== '').length;

  if (phase === 'config') {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-6 py-12 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-primary/10 p-4 rounded-3xl shadow-inner backdrop-blur-md relative">
                <Settings2 className="w-10 h-10 text-primary" />
                <Zap className="absolute -top-1 -right-1 w-5 h-5 text-yellow-500 animate-pulse" />
              </div>
              <div>
                <h1 className="text-4xl font-bold font-headline">{language === 'en' ? 'Session Configuration' : 'সেশন কনফিগারেশন'}</h1>
                <p className="text-muted-foreground text-lg">
                  {examSelection ? `${examSelection.class || ''} > ${examSelection.subject} > ${examSelection.topics?.length > 1 ? `${examSelection.topics.length} Chapters` : (examSelection.topics?.[0] || 'Whole Book')}` : 'Custom practice setup'}
                </p>
              </div>
            </div>

            <Card className="rounded-[40px] border-none shadow-2xl glass overflow-hidden">
              <CardContent className="p-10 space-y-10">
                <section>
                  <label className="text-xl font-bold mb-6 block">{language === 'en' ? 'Assessment Type' : 'মূল্যায়নের ধরন'}</label>
                  <div className="grid grid-cols-2 gap-6">
                    <motion.div whileHover={{ scale: 1.02 }} 
                      onClick={() => setExamConfig({ mode: 'MCQ' })}
                      className={cn(
                        "flex flex-col items-center gap-4 p-8 rounded-[32px] border-2 transition-all cursor-pointer relative",
                        examConfig.mode === 'MCQ' ? "border-primary bg-primary/5 shadow-xl" : "border-muted hover:border-primary/30"
                      )}>
                      <CheckCircle className={cn("w-10 h-10 mb-3", examConfig.mode === 'MCQ' ? "text-primary" : "text-muted-foreground")} />
                      <span className="font-bold text-2xl">MCQ Mode</span>
                    </motion.div>
                    
                    <motion.div whileHover={{ scale: 1.02 }} 
                      onClick={() => setExamConfig({ mode: 'Written' })}
                      className={cn(
                        "flex flex-col items-center gap-4 p-8 rounded-[32px] border-2 transition-all cursor-pointer relative",
                        examConfig.mode === 'Written' ? "border-primary bg-primary/5 shadow-xl" : "border-muted hover:border-primary/30"
                      )}>
                      <FileText className={cn("w-10 h-10 mb-3", examConfig.mode === 'Written' ? "text-primary" : "text-muted-foreground")} />
                      <span className="font-bold text-2xl">Written Mode</span>
                    </motion.div>
                  </div>
                </section>

                <section>
                  <div className="flex justify-between items-center mb-6">
                    <label className="text-xl font-bold">{language === 'en' ? 'Number of Questions' : 'প্রশ্নের সংখ্যা'}</label>
                    <span className="bg-primary text-white px-6 py-1.5 rounded-full font-bold text-lg">{examConfig.count}</span>
                  </div>
                  <Slider value={[examConfig.count]} min={1} max={100} step={1} onValueChange={(val) => setExamConfig({ count: val[0] })} />
                </section>

                <section>
                  <div className="flex justify-between items-center mb-6">
                    <label className="text-xl font-bold">{language === 'en' ? 'Time Limit (Minutes)' : 'সময় সীমা (মিনিট)'}</label>
                    <span className="bg-accent text-white px-6 py-1.5 rounded-full font-bold text-lg">{examConfig.timeLimit}m</span>
                  </div>
                  <Slider value={[examConfig.timeLimit]} min={1} max={180} step={1} onValueChange={(val) => setExamConfig({ timeLimit: val[0] })} />
                </section>

                <Button onClick={handleStartExam} className="w-full h-16 rounded-[24px] text-xl font-bold shadow-2xl shadow-primary/30">
                  {language === 'en' ? 'Launch Session' : 'সেশন শুরু করুন'} <ArrowRight className="ml-2 w-6 h-6" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </main>
      </div>
    );
  }

  if (phase === 'result') {
    const score = calculateScore();
    const percentage = Math.round((score / questions.length) * 100);
    const wrongAnswers = questions.length - score;

    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-6 py-12 max-w-4xl">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8">
            <Card className="rounded-[40px] shadow-2xl overflow-hidden border-none glass p-12 text-center">
              <div className={cn(
                "w-24 h-24 rounded-[32px] flex items-center justify-center mx-auto mb-6",
                percentage >= 70 ? "bg-green-100 text-green-600" : "bg-primary/10 text-primary"
              )}>
                <Trophy className="w-12 h-12" />
              </div>
              <h2 className="text-5xl font-bold mb-2 font-headline">{language === 'en' ? 'Exam Completed' : 'পরীক্ষা সম্পন্ন'}</h2>
              
              <div className="mb-8 space-y-4">
                <div className="flex justify-center gap-8 text-xl font-bold">
                  <div className="text-green-600 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5" /> {language === 'en' ? 'Correct' : 'সঠিক'}: {score}
                  </div>
                  <div className="text-red-500 flex items-center gap-2">
                    <XCircle className="w-5 h-5" /> {language === 'en' ? 'Wrong' : 'ভুল'}: {wrongAnswers}
                  </div>
                </div>
                <p className="text-2xl font-bold text-muted-foreground">{language === 'en' ? 'Overall Score' : 'মোট স্কোর'}: <span className="text-primary">{score} / {questions.length}</span></p>
                <div className="max-w-xs mx-auto">
                  <Progress value={percentage} className="h-3" />
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <Button className="rounded-2xl h-12 px-8 font-bold" onClick={() => setPhase('config')}>
                  {language === 'en' ? 'New Practice' : 'নতুন প্র্যাকটিস'}
                </Button>
                <Button variant="outline" className="rounded-2xl h-12 px-8 font-bold" onClick={() => setShowOnlyAnswers(!showOnlyAnswers)}>
                  {showOnlyAnswers ? (language === 'en' ? 'Show All Options' : 'সব অপশন দেখুন') : (language === 'en' ? 'View Answers Only' : 'শুধু উত্তরগুলো দেখুন')}
                </Button>
                <Button variant="ghost" className="rounded-2xl h-12 px-8 font-bold" onClick={() => window.location.href='/dashboard/student'}>
                  {language === 'en' ? 'Back to Dashboard' : 'ড্যাশবোর্ডে ফিরে যান'}
                </Button>
              </div>
            </Card>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold font-headline flex items-center gap-2">
                <LayoutGrid className="text-primary w-6 h-6" /> {language === 'en' ? 'Detailed Review' : 'বিস্তারিত রিভিউ'}
              </h3>
              
              <div className="grid gap-6">
                {questions.map((q, i) => {
                  let isCorrect = false;
                  if (q.type === 'MCQ') {
                    isCorrect = userAnswers[i] === q.correct;
                  } else {
                    const userAns = (userAnswers[i] as string || '').toLowerCase().trim();
                    const correctAns = (q.correctAnswer || '').toLowerCase().trim();
                    isCorrect = userAns && (userAns.includes(correctAns) || correctAns.includes(userAns));
                  }
                  const isSkipped = userAnswers[i] === null || userAnswers[i] === '';
                  
                  return (
                    <Card key={i} className="rounded-[32px] border-none shadow-lg overflow-hidden glass">
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex gap-4">
                             <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center font-bold text-sm shrink-0">{i + 1}</div>
                             <CardTitle className="text-xl font-body leading-tight">{q.q}</CardTitle>
                          </div>
                          <div className={cn(
                            "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shrink-0",
                            isCorrect ? "bg-green-100 text-green-700" : (isSkipped ? "bg-muted text-muted-foreground" : "bg-red-100 text-red-700")
                          )}>
                            {isCorrect ? (language === 'en' ? "Correct" : "সঠিক") : (isSkipped ? (language === 'en' ? "Skipped" : "বাদ দেওয়া") : (language === 'en' ? "Incorrect" : "ভুল"))}
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {q.type === 'MCQ' ? (
                          <div className="grid grid-cols-1 gap-3">
                            {showOnlyAnswers ? (
                              <div className="p-4 rounded-2xl border-2 border-green-500 bg-green-50 flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                  <Check className="w-5 h-5 text-green-600" />
                                  <span className="font-bold text-green-700">
                                    {language === 'en' ? 'Correct Answer' : 'সঠিক উত্তর'}: {q.options[q.correct]}
                                  </span>
                                </div>
                                <CheckCircle2 className="w-6 h-6 text-green-600" />
                              </div>
                            ) : (
                              q.options.map((opt: string, idx: number) => {
                                const isSelected = userAnswers[i] === idx;
                                const isCorrectOpt = idx === q.correct;
                                return (
                                  <div 
                                    key={idx}
                                    className={cn(
                                      "p-4 rounded-2xl border-2 flex items-center justify-between text-sm transition-all",
                                      isCorrectOpt ? "border-green-500 bg-green-50" : 
                                      (isSelected && !isCorrectOpt) ? "border-red-500 bg-red-50" : "border-muted opacity-80"
                                    )}
                                  >
                                    <div className="flex items-center gap-3">
                                      <div className={cn(
                                        "w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold",
                                        isCorrectOpt ? "bg-green-500 text-white" : "bg-muted text-muted-foreground"
                                      )}>
                                        {String.fromCharCode(65 + idx)}
                                      </div>
                                      <span className={cn("font-medium", isCorrectOpt ? "text-green-700 font-bold" : "")}>{opt}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      {isCorrectOpt && <CheckCircle2 className="w-6 h-6 text-green-600" />}
                                      {isSelected && !isCorrectOpt && <XCircle className="w-6 h-6 text-red-500" />}
                                    </div>
                                  </div>
                                );
                              })
                            )}
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div className="bg-muted/30 p-4 rounded-2xl">
                              <p className="text-xs font-bold text-muted-foreground mb-2 uppercase">{language === 'en' ? 'Your Answer' : 'আপনার উত্তর'}:</p>
                              <p className="text-sm italic">{userAnswers[i] || (language === 'en' ? "No answer provided." : "কোন উত্তর দেওয়া হয়নি।")}</p>
                            </div>
                            <div className="bg-green-50 border border-green-100 p-4 rounded-2xl">
                              <p className="text-xs font-bold text-green-600 mb-2 uppercase">{language === 'en' ? 'Expected Answer' : 'প্রত্যাশিত উত্তর'}:</p>
                              <p className="text-sm text-green-800 font-bold">{q.correctAnswer}</p>
                            </div>
                          </div>
                        )}
                        {q.explanation && (
                          <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10 mt-2">
                             <p className="text-xs font-bold text-primary mb-1 uppercase tracking-wider">{language === 'en' ? 'AI Insight' : 'এআই ইনসাইট'}:</p>
                             <p className="text-sm text-muted-foreground">{q.explanation}</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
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
          <Button variant="destructive" className="rounded-xl h-12 px-6 font-bold" onClick={handleFinalSubmission}>{language === 'en' ? 'Submit' : 'জমা দিন'}</Button>
        </div>
      </nav>

      <main className="flex-1 container mx-auto px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex-1 space-y-8">
            <div className="space-y-3">
              <div className="flex justify-between text-sm font-bold text-muted-foreground px-1">
                <span>{language === 'en' ? 'Progress' : 'অগ্রগতি'}</span>
                <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
              </div>
              <Progress value={((currentQuestion + 1) / questions.length) * 100} className="h-3 rounded-full" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div key={currentQuestion} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <Card className="p-10 glass rounded-[40px] shadow-2xl min-h-[450px] border-none">
                  <h2 className="text-3xl font-bold font-body leading-tight mb-12">{questions[currentQuestion]?.q}</h2>
                  
                  {examConfig.mode === 'MCQ' ? (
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
                      <div className="relative">
                        <textarea 
                          placeholder={language === 'en' ? "Type your answer here..." : "আপনার উত্তর এখানে লিখুন..."}
                          className="flex min-h-[250px] w-full rounded-[32px] p-8 text-xl border-2 glass shadow-inner ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                          value={userAnswers[currentQuestion] as string || ''}
                          onChange={(e: any) => {
                            const newAns = [...userAnswers];
                            newAns[currentQuestion] = e.target.value;
                            setUserAnswers(newAns);
                          }}
                          disabled={isProcessingOcr}
                        />
                        {isProcessingOcr && (
                          <div className="absolute inset-0 bg-white/60 flex flex-col items-center justify-center rounded-[32px] backdrop-blur-sm">
                             <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                             <p className="font-bold text-primary">{language === 'en' ? "Analyzing Handwriting..." : "হাতের লেখা বিশ্লেষণ করা হচ্ছে..."}</p>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <Button 
                          variant="outline" 
                          onClick={() => fileInputRef.current?.click()} 
                          className="rounded-full gap-3 h-12 px-6 border-2"
                          disabled={isProcessingOcr}
                        >
                          <Camera className="w-5 h-5 text-primary" /> {language === 'en' ? 'Upload Photo' : 'ছবি আপলোড'}
                        </Button>
                        <input type="file" className="hidden" ref={fileInputRef} accept="image/*" onChange={handleImageUpload} />
                        {userImages[currentQuestion] && <div className="text-sm font-bold text-green-600 flex items-center gap-2"><Check className="w-4 h-4" /> {language === 'en' ? "Uploaded" : "আপলোড করা হয়েছে"}</div>}
                      </div>
                    </div>
                  )}
                </Card>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between pt-4">
              <Button variant="outline" onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))} disabled={currentQuestion === 0} className="rounded-full px-10 h-14 font-bold border-2">
                <ChevronLeft className="w-6 h-6 mr-2" /> {language === 'en' ? 'Previous' : 'পূর্ববর্তী'}
              </Button>
              <Button 
                onClick={() => {
                  if (currentQuestion + 1 < questions.length) setCurrentQuestion(prev => prev + 1);
                  else handleFinalSubmission();
                }} 
                className="rounded-full px-12 h-16 text-xl font-bold shadow-2xl"
              >
                {currentQuestion + 1 === questions.length ? (language === 'en' ? "Finish Exam" : "পরীক্ষা শেষ করুন") : (language === 'en' ? "Next Question" : "পরবর্তী প্রশ্ন")} <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
            </div>
          </div>

          <aside className="w-full lg:w-80 shrink-0">
            <Card className="rounded-[32px] glass sticky top-28 border-none shadow-xl overflow-hidden">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-2 mb-1">
                  <LayoutGrid className="w-5 h-5 text-primary" />
                  <CardTitle className="text-lg font-headline">{language === 'en' ? 'Navigator' : 'নেভিগেটর'}</CardTitle>
                </div>
                <CardDescription className="flex justify-between items-center">
                  <span>{answeredCount}/{questions.length}</span>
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
                          : (userAnswers[i] !== null && userAnswers[i] !== '')
                            ? "bg-green-100 text-green-700 border-green-200"
                            : "bg-muted/50 text-muted-foreground border-transparent hover:border-primary/30"
                      )}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}
