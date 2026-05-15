
"use client";

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { useApp } from '@/context/app-context';
import { translations } from '@/lib/translations';
import { TrendingUp, Award, Clock, BookOpen, BrainCircuit, PlayCircle, Loader2 } from 'lucide-react';
import { studentAdaptivePractice, StudentAdaptivePracticeOutput } from '@/ai/flows/student-adaptive-practice-flow';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import Link from 'next/link';

export default function StudentDashboard() {
  const { language, user } = useApp();
  const t = translations[language];
  const [aiAnalysis, setAiAnalysis] = useState<StudentAdaptivePracticeOutput | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);

  // Extract first name for personalization
  const firstName = user?.displayName?.split(' ')[0] || 'Explorer';

  useEffect(() => {
    fetchAiInsights();
  }, [user]);

  const fetchAiInsights = async () => {
    if (!user) return;
    setLoadingAi(true);
    try {
      // In a real app, this would fetch the student's actual performance from Firestore first
      const result = await studentAdaptivePractice({
        studentId: user.uid,
        currentSubject: "Mathematics",
        currentChapter: "Calculus",
        examType: "MCQ",
        numberOfQuestions: 5,
        pastPerformanceData: [
          {
            examId: "math_01",
            subject: "Mathematics",
            chapter: "Algebra",
            score: 7,
            totalQuestions: 10,
            incorrectTopics: ["Quadratic Equations"],
            difficultyLevel: "Medium"
          }
        ]
      });
      setAiAnalysis(result);
    } catch (error) {
      console.error("Failed to load AI insights", error);
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-6 py-12">
        <header className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-4xl font-bold font-headline mb-2">{t.welcome}, {firstName}! 👋</h1>
            <p className="text-muted-foreground">Here's your personalized learning journey summary.</p>
          </motion.div>
          <Link href="/academic">
            <Button className="rounded-full h-12 px-8 shadow-lg hover:shadow-primary/30 flex items-center gap-2">
              {t.startExam}
            </Button>
          </Link>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <Card className="rounded-[32px] border-none shadow-xl bg-primary text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline text-white/90">
                <BrainCircuit className="w-5 h-5" /> AI Readiness Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between mb-4">
                <span className="text-6xl font-bold">{loadingAi ? <Loader2 className="w-10 h-10 animate-spin" /> : aiAnalysis?.readinessScore || 75}%</span>
                <TrendingUp className="w-8 h-8 opacity-50" />
              </div>
              <Progress value={loadingAi ? 0 : aiAnalysis?.readinessScore || 75} className="bg-white/20 h-2" />
              <p className="mt-4 text-sm text-white/80">You're doing better than 84% of peers in Mathematics.</p>
            </CardContent>
          </Card>

          <Card className="rounded-[32px] border-none shadow-xl col-span-1 md:col-span-2 overflow-hidden">
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Clock className="w-5 h-5 text-accent" /> Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { label: 'Physics Quiz - Electricity', date: '2 hours ago', score: '8/10', color: 'bg-green-500' },
                { label: 'English Writing Assignment', date: 'Yesterday', score: 'Pending', color: 'bg-orange-500' },
                { label: 'Math Practice Exam', date: '2 days ago', score: '15/20', color: 'bg-blue-500' }
              ].map((activity, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-3 h-3 rounded-full ${activity.color}`} />
                    <div>
                      <p className="font-semibold">{activity.label}</p>
                      <p className="text-xs text-muted-foreground">{activity.date}</p>
                    </div>
                  </div>
                  <span className="font-bold text-primary">{activity.score}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-2xl font-bold font-headline mb-6 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-primary" /> {t.continueLearning}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: 'Advanced Chemistry', progress: 45, lessons: '12/24', image: 'https://picsum.photos/seed/chem/400/200' },
                  { title: 'Modern History', progress: 80, lessons: '18/20', image: 'https://picsum.photos/seed/hist/400/200' }
                ].map((course, i) => (
                  <motion.div key={i} whileHover={{ scale: 1.02 }}>
                    <Card className="overflow-hidden border-none shadow-lg rounded-[24px]">
                      <div className="h-40 bg-muted relative">
                        <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                          <PlayCircle className="text-white w-12 h-12" />
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="font-bold text-lg mb-4">{course.title}</h3>
                        <div className="flex justify-between items-center mb-2 text-sm text-muted-foreground">
                          <span>Progress</span>
                          <span>{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2 mb-4" />
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">{course.lessons} Lessons</span>
                          <Button variant="ghost" size="sm">Resume</Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </section>

            {aiAnalysis && (
              <section className="bg-accent/5 p-8 rounded-[32px] border-2 border-dashed border-accent/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-accent p-3 rounded-2xl text-white">
                    <BrainCircuit className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold font-headline">{t.recommendations}</h2>
                    <p className="text-sm text-muted-foreground">Personalized by EduOrbit AI Insight engine.</p>
                  </div>
                </div>
                
                <Alert className="mb-6 bg-white border-none shadow-sm rounded-2xl">
                   <AlertTitle className="text-accent font-bold">Insight: Attention Needed</AlertTitle>
                   <AlertDescription className="text-muted-foreground">
                     {aiAnalysis.recommendations}
                   </AlertDescription>
                </Alert>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {aiAnalysis.weakAreas.map((area, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-2xl shadow-sm">
                      <div className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center font-bold">!</div>
                      <span className="font-medium">{area}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="space-y-8">
            <Card className="rounded-[32px] border-none shadow-xl">
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-500" /> Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className={`aspect-square rounded-2xl flex items-center justify-center ${i <= 3 ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground opacity-30'}`}>
                       <Award className="w-6 h-6" />
                    </div>
                  ))}
                </div>
                <Button variant="link" className="w-full mt-6 text-primary">View all badges</Button>
              </CardContent>
            </Card>

            <Card className="rounded-[32px] border-none shadow-xl bg-gradient-to-br from-indigo-600 to-primary text-white p-2">
              <CardContent className="pt-8 text-center">
                <h3 className="text-xl font-bold mb-4">Unlock Premium Questions</h3>
                <p className="text-sm text-white/70 mb-8">Access 10,000+ specialized practice sets for BCS & Admission Tests.</p>
                <Button className="w-full bg-white text-primary hover:bg-slate-100 rounded-2xl h-12 font-bold">Upgrade Now</Button>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}
