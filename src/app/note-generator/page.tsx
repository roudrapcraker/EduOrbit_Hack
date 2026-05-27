"use client";

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApp } from '@/context/app-context';
import { translations } from '@/lib/translations';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Sparkles, Loader2, FileText, CheckCircle2, List } from 'lucide-react';
import { generateStudyNotes, NoteGeneratorOutput } from '@/ai/flows/note-generator-flow';
import toast from 'react-hot-toast';

export default function NoteGeneratorPage() {
  const { language } = useApp();
  const t = translations[language];
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [notes, setNotes] = useState<NoteGeneratorOutput | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) {
      toast.error(language === 'en' ? "Please enter a topic" : "দয়া করে একটি টপিক লিখুন");
      return;
    }

    setLoading(true);
    setNotes(null);
    try {
      const result = await generateStudyNotes({
        topic,
        language: language as 'en' | 'bn'
      });
      setNotes(result);
      toast.success(language === 'en' ? "Notes generated successfully!" : "নোট তৈরি সম্পন্ন হয়েছে!");
    } catch (error) {
      console.error(error);
      toast.error(language === 'en' ? "Failed to generate notes." : "নোট তৈরি করতে ব্যর্থ হয়েছে।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-6 py-20 max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold mb-6">
            <Sparkles className="w-4 h-4" />
            <span>AI Study Assistant</span>
          </div>
          <h1 className="text-4xl font-bold font-headline mb-4">{t.noteGenTitle}</h1>
          <p className="text-muted-foreground text-lg">{t.featNotesDesc}</p>
        </motion.div>

        <Card className="rounded-[32px] shadow-2xl border-none glass overflow-hidden mb-12">
          <CardContent className="p-8">
            <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-4">
              <Input 
                placeholder={t.noteGenPlaceholder}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="h-14 rounded-2xl bg-white/50 border-2 text-lg"
                disabled={loading}
              />
              <Button 
                type="submit" 
                disabled={loading}
                className="h-14 rounded-2xl px-8 text-lg font-bold shadow-xl shadow-primary/20 min-w-[200px]"
              >
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : t.generateNotes}
              </Button>
            </form>
          </CardContent>
        </Card>

        <AnimatePresence>
          {notes && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8 pb-20"
            >
              <Card className="rounded-[40px] border-none shadow-xl glass overflow-hidden">
                <CardHeader className="bg-primary/5 border-b border-primary/10 p-10">
                  <div className="flex items-center gap-4 mb-2">
                    <FileText className="text-primary w-8 h-8" />
                    <CardTitle className="text-3xl font-bold font-headline">{notes.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-10 space-y-12">
                  <section>
                    <h3 className="text-xl font-bold font-headline mb-4 flex items-center gap-2 text-primary">
                      <BookOpen className="w-5 h-5" /> {t.summary}
                    </h3>
                    <p className="text-lg leading-relaxed text-muted-foreground bg-muted/30 p-6 rounded-3xl border border-muted">
                      {notes.summary}
                    </p>
                  </section>

                  <section>
                    <h3 className="text-xl font-bold font-headline mb-6 flex items-center gap-2 text-primary">
                      <List className="w-5 h-5" /> {t.keyPoints}
                    </h3>
                    <div className="grid gap-4">
                      {notes.keyPoints.map((point, i) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex gap-4 p-5 bg-white rounded-2xl shadow-sm border border-muted/50"
                        >
                          <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0 mt-1">
                            {i + 1}
                          </div>
                          <span className="text-base text-foreground/80">{point}</span>
                        </motion.div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h3 className="text-xl font-bold font-headline mb-6 flex items-center gap-2 text-primary">
                      <CheckCircle2 className="w-5 h-5" /> {t.keyTerms}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {notes.keyTerms.map((term, i) => (
                        <div key={i} className="p-6 bg-accent/5 rounded-[24px] border border-accent/10">
                          <p className="font-bold text-lg mb-1 text-accent">{term.term}</p>
                          <p className="text-sm text-muted-foreground">{term.definition}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                </CardContent>
              </Card>
              
              <div className="flex justify-center">
                <Button variant="outline" className="rounded-full h-12 px-8" onClick={() => window.print()}>
                  Download as PDF
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
