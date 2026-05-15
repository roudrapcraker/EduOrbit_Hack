"use client";

import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/home/Hero';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { 
  GraduationCap, 
  BookOpen, 
  Briefcase, 
  Award, 
  Search, 
  BrainCircuit, 
  Users, 
  Trophy, 
  Rocket, 
  Target,
  Zap,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '@/context/app-context';
import { translations } from '@/lib/translations';
import Link from 'next/link';

export default function Home() {
  const { language } = useApp();
  const t = translations[language];

  const categories = [
    { icon: GraduationCap, title: t.academic, desc: "Classes 1-12 | MCQ & Written", color: "bg-blue-500", href: "/academic" },
    { icon: Search, title: t.admission, desc: "Engineering, Medical, Varsity", color: "bg-indigo-600", href: "/admission" },
    { icon: BrainCircuit, title: "SAT & GRE", desc: "Global Exam Readiness", color: "bg-purple-600", href: "/admission" },
    { icon: Briefcase, title: t.govJobs, desc: "BCS, Bank, Railway & More", color: "bg-teal-600", href: "/gov-jobs" },
    { icon: Award, title: t.skills, desc: "AI, Web, Design & Language", color: "bg-orange-500", href: "/skills" },
  ];

  const stats = [
    { label: "Active Students", value: "500k+", icon: Users },
    { label: "Mock Exams", value: "10M+", icon: Rocket },
    { label: "Success Rate", value: "94%", icon: Trophy },
    { label: "Questions", value: "1M+", icon: Target },
  ];

  const steps = [
    { title: "Select Domain", desc: "Choose your path from Academic, Admission, or Career goals.", icon: CheckCircle2 },
    { title: "AI Setup", desc: "Configure your mode, timer, and topics for a tailored experience.", icon: Zap },
    { title: "Practice & Submit", desc: "Solve real-time MCQs or upload handwritten written answers.", icon: BookOpen },
    { title: "Get Insights", desc: "Receive instant AI analysis and personalized study recommendations.", icon: BrainCircuit },
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      
      {/* Categories Grid */}
      <section className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10, scale: 1.02 }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
            >
              <Link href={cat.href}>
                <Card className="h-full border-none shadow-lg hover:shadow-2xl transition-all cursor-pointer group rounded-[32px] overflow-hidden glass">
                  <CardContent className="p-8 flex flex-col items-center text-center">
                    <div className={`p-4 rounded-2xl ${cat.color} text-white mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                      <cat.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold font-headline mb-3">{cat.title}</h3>
                    <p className="text-sm text-muted-foreground">{cat.desc}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center text-white"
              >
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-md">
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-4xl font-bold mb-1 font-headline">{stat.value}</div>
                <div className="text-white/70 text-sm font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-6 py-32">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold font-headline mb-6">AI-Driven Adaptive Learning</h2>
          <p className="text-lg text-muted-foreground">
            Our proprietary engine analyzes your performance in real-time to create a learning path that evolves with you.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-12">
            {[
              { title: "Real-time Readiness Score", desc: "Know exactly how prepared you are for your target exam with our dynamic 0-100 score.", icon: Target },
              { title: "Automated Mock Exams", desc: "Generate thousands of unique exam sets tailored to your weak areas automatically.", icon: Zap },
              { title: "Handwriting Analysis", desc: "Upload photos of your scripts and let our AI grade your descriptive answers.", icon: BookOpen },
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex gap-6"
              >
                <div className="w-14 h-14 shrink-0 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                  <feature.icon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 font-headline">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              className="aspect-square bg-white rounded-[40px] shadow-2xl p-4 overflow-hidden relative glass border-8 border-white/50"
            >
              <img 
                src="https://picsum.photos/seed/edtech-ai-2/800/800" 
                alt="AI Analytics Dashboard" 
                className="w-full h-full object-cover rounded-[30px]"
                data-ai-hint="Education Analysis"
              />
            </motion.div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent rounded-full -z-10 blur-3xl opacity-50" />
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="bg-muted/30 py-32 border-y">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold font-headline mb-20 text-center">Your Journey with EduOrbit</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="relative group">
                {i < 3 && <div className="hidden lg:block absolute top-10 left-full w-full h-[2px] bg-primary/20 -z-10" />}
                <div className="w-20 h-20 bg-white dark:bg-slate-900 rounded-[24px] shadow-xl flex items-center justify-center mb-8 mx-auto group-hover:bg-primary group-hover:text-white transition-all transform group-hover:-translate-y-2">
                  <step.icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold font-headline mb-4 text-center">{step.title}</h3>
                <p className="text-muted-foreground text-center text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 container mx-auto px-6">
        <h2 className="text-4xl font-bold font-headline mb-20 text-center">Voices of Success</h2>
        <div className="grid md:grid-cols-3 gap-12">
          {[
            { name: "Sadek Ahmed", role: "BCS Aspirant", quote: "The AI recommendations saved me hundreds of hours. I focused only on what mattered." },
            { name: "Meherin Islam", role: "Medical Candidate", quote: "Being able to upload my handwritten answers for AI feedback was a game changer for me." },
            { name: "Tanvir Hossain", role: "Class 10 Student", quote: "The adaptive practice exams helped me increase my Math score from 60 to 95 in just 2 months!" },
          ].map((test, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-10 rounded-[40px] glass shadow-xl relative"
            >
              <div className="absolute -top-6 left-10 w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white text-3xl font-serif">“</div>
              <p className="text-lg italic text-muted-foreground mb-8">"{test.quote}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-muted overflow-hidden">
                   <img src={`https://picsum.photos/seed/user-${i}/100/100`} alt={test.name} />
                </div>
                <div>
                  <div className="font-bold">{test.name}</div>
                  <div className="text-xs text-primary font-bold">{test.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-6 mb-32">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-primary to-accent rounded-[48px] p-12 md:p-24 text-center text-white shadow-2xl relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <h2 className="text-4xl md:text-6xl font-bold font-headline mb-8 relative z-10">Ready to orbit your goals?</h2>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto relative z-10">Join 500,000+ students achieving their dreams with the power of EduOrbit AI.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
            <Link href="/login">
              <button className="h-16 px-12 rounded-full bg-white text-primary font-bold text-xl shadow-xl hover:bg-slate-100 transition-all transform hover:scale-105">
                Join for Free
              </button>
            </Link>
            <Link href="/admission">
              <button className="h-16 px-12 rounded-full bg-white/20 text-white font-bold text-xl backdrop-blur-md border border-white/30 hover:bg-white/30 transition-all transform hover:scale-105">
                Explore Courses
              </button>
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
