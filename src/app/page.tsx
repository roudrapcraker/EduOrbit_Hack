
"use client";

import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/home/Hero';
import { Card, CardContent } from '@/components/ui/card';
import { GraduationCap, BookOpen, Briefcase, Award, Search, BrainCircuit } from 'lucide-react';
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

  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      
      <section className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
            >
              <Link href={cat.href}>
                <Card className="h-full border-none shadow-lg hover:shadow-2xl transition-all cursor-pointer group rounded-3xl overflow-hidden">
                  <CardContent className="p-8 flex flex-col items-center text-center">
                    <div className={`p-4 rounded-2xl ${cat.color} text-white mb-6 group-hover:scale-110 transition-transform`}>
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

      <section className="bg-primary/5 py-24">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold font-headline mb-6">AI-Driven Adaptive Learning Engine</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our proprietary GenAI model analyzes your strengths and weaknesses in real-time, 
              generating personalized mock exams and study plans that evolve as you learn.
            </p>
            <ul className="space-y-4">
              {['Real-time Readiness Score', 'Weak Area Identification', 'Automated Mock Exams', 'Dynamic Subject Mapping'].map((feat, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white text-[10px]">✓</div>
                  <span className="font-medium">{feat}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="aspect-square bg-white rounded-[40px] shadow-2xl p-4 overflow-hidden relative">
              <img 
                src="https://picsum.photos/seed/edtech-ai/600/600" 
                alt="AI Analytics Dashboard" 
                className="w-full h-full object-cover rounded-[30px]"
                data-ai-hint="Education Dashboard"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
