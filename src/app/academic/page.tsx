
"use client";

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, GraduationCap, ArrowLeft, Book, CheckSquare, Square, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';

const ACADEMIC_CURRICULUM: Record<string, any> = {
  "Class 1": {
    "Amar Bangla Boi": ["বর্ণ পরিচয়", "শব্দ গঠন", "ছোট গল্প", "ছড়া", "প্রাণী পরিচিতি", "পরিবার", "প্রকৃতি", "দেশপ্রেম"],
    "English for Today": ["Alphabet", "Greetings", "My Family", "Numbers", "Fruits", "Animals", "School", "Seasons"],
    "Mathematics": ["Counting Numbers", "Addition", "Subtraction", "Shapes", "Measurement", "Time", "Money"]
  },
  "Class 2": {
    "Bangla": ["বর্ণ ও শব্দ", "বাক্য গঠন", "কবিতা", "গল্প", "আমাদের দেশ", "স্বাস্থ্য"],
    "English": ["Daily Activities", "Food", "Birds and Animals", "Festivals", "Village and City"],
    "Mathematics": ["Large Numbers", "Addition and Subtraction", "Multiplication", "Division", "Fractions", "Geometry"]
  },
  "Class 3": {
    "Bangla": ["গল্প", "কবিতা", "মুক্তিযুদ্ধ", "পরিবেশ", "নৈতিক শিক্ষা"],
    "English": ["Hobbies", "Games", "Seasons", "Health", "Nature"],
    "Mathematics": ["Four Basic Operations", "Fractions", "Word Problems", "Measurement", "Time", "Geometry"],
    "Science": ["Living Things", "Human Body", "Plants", "Weather", "Food Chain"]
  },
  "Class 4": {
    "Bangla": ["সাহিত্য পাঠ", "কবিতা", "মুক্তিযুদ্ধ", "বিজ্ঞান বিষয়ক লেখা"],
    "English": ["Occupations", "Environment", "Health and Hygiene", "Travel"],
    "Mathematics": ["Multiplication", "Division", "Factors and Multiples", "Fractions", "Decimals", "Geometry"],
    "Science": ["Plants and Animals", "Food and Nutrition", "Force", "Energy", "Environment"]
  },
  "Class 5": {
    "Bangla": ["কবিতা", "গল্প", "প্রবন্ধ", "ইতিহাস", "দেশপ্রেম"],
    "English": ["Our Liberation War", "Health", "Traffic Rules", "Climate", "Technology"],
    "Mathematics": ["Percentage", "Average", "Decimals", "Ratio", "Geometry", "Data Handling"],
    "Science": ["Human Body", "Water", "Electricity", "Natural Resources", "Solar System"]
  },
  "Class 6": {
    "Bangla": ["গদ্য", "পদ্য", "নাটক", "ব্যাকরণ"],
    "English": ["People", "Education", "Food and Nutrition", "Dreams", "Environment"],
    "Mathematics": ["Algebra", "Integers", "Fractions", "Simple Equations", "Geometry", "Statistics"],
    "Science": ["Scientific Method", "Cells", "Matter", "Force", "Energy", "Earth"],
    "ICT": ["Computer Basics", "Internet", "MS Office", "Digital Safety"]
  },
  "Class 7": {
    "Bangla": ["গল্প", "কবিতা", "ব্যাকরণ", "রচনা"],
    "English": ["Childhood", "Adolescence", "Healthy Lifestyle", "Climate Change"],
    "Mathematics": ["Rational Numbers", "Algebraic Expressions", "Linear Equations", "Geometry", "Profit and Loss"],
    "Science": ["Structure of Matter", "Human Body", "Photosynthesis", "Electricity", "Motion"]
  },
  "Class 8": {
    "Bangla": ["সাহিত্য", "কবিতা", "নাটক", "ব্যাকরণ"],
    "English": ["Wonders of the World", "Technology", "Teenage Problems", "Environment"],
    "Mathematics": ["Set", "Algebra", "Factorization", "Linear Equations", "Trigonometry Basics"],
    "Science": ["Atom", "Acid and Base", "Respiration", "Light", "Universe"]
  },
  "Class 9-10": {
    "groups": ["Science", "Business Studies", "Humanities"],
    "Common": {
      "Bangla 1st Paper": ["গদ্য", "কবিতা", "উপন্যাস", "নাটক"],
      "Bangla 2nd Paper": ["ব্যাকরণ", "ভাবসম্প্রসারণ", "রচনা", "আবেদনপত্র"],
      "English 1st Paper": ["Seen Passage", "Unseen Passage", "Paragraph", "Dialogue"],
      "English 2nd Paper": ["Grammar", "Composition", "CV Writing", "Formal Letters"],
      "Mathematics": ["Algebra", "Geometry", "Trigonometry", "Statistics"],
      "ICT": ["Information Technology", "HTML", "Database", "Programming Basics"]
    },
    "Science": {
      "Physics": ["Motion", "Force", "Work and Power", "Heat", "Light", "Electricity", "Modern Physics"],
      "Chemistry": ["Structure of Matter", "Periodic Table", "Chemical Bond", "Acids and Bases", "Organic Chemistry"],
      "Biology": ["Cell", "Tissue", "Digestion", "Respiration", "Reproduction", "Ecology"],
      "Higher Mathematics": ["Matrix", "Coordinate Geometry", "Calculus", "Trigonometry"]
    },
    "Business Studies": {
      "Accounting": ["Transactions", "Ledger", "Journal", "Financial Statements"],
      "Finance and Banking": ["Banking System", "Savings", "Investment", "Insurance"],
      "Business Entrepreneurship": ["Business Concept", "Entrepreneurship", "Management", "Marketing"]
    },
    "Humanities": {
      "History": ["Ancient Civilization", "Liberation War", "World History"],
      "Civics": ["Citizenship", "Constitution", "Government"],
      "Economics": ["Basic Economics", "Demand and Supply", "National Income"]
    }
  },
  "HSC (11-12)": {
    "groups": ["Science", "Business Studies", "Humanities"],
    "Common": {
      "Bangla": ["Ancient Literature", "Modern Poetry", "Drama", "Grammar"],
      "English": ["Reading Skills", "Writing Skills", "Grammar", "Application Writing"],
      "ICT": ["Database", "Programming", "Networking", "HTML"]
    },
    "Science": {
      "Physics 1st Paper": ["Physical World", "Vector", "Motion", "Newtonian Mechanics", "Work Energy Power"],
      "Physics 2nd Paper": ["Thermodynamics", "Electrostatics", "Current Electricity", "Modern Physics"],
      "Chemistry 1st Paper": ["Atomic Structure", "Chemical Changes", "Periodic Table", "Chemical Bond"],
      "Chemistry 2nd Paper": ["Organic Chemistry", "Electrochemistry", "Quantitative Chemistry"],
      "Biology 1st Paper": ["Cell Biology", "Microbiology", "Plant Physiology", "Genetics"],
      "Biology 2nd Paper": ["Human Physiology", "Evolution", "Ecology", "Biotechnology"],
      "Higher Mathematics 1st Paper": ["Matrix", "Straight Line", "Circle", "Trigonometry"],
      "Higher Mathematics 2nd Paper": ["Differential Calculus", "Integral Calculus", "Probability", "Dynamics"]
    },
    "Business Studies": {
      "Accounting": ["Partnership Business", "Company Accounts", "Financial Statements"],
      "Finance Banking and Insurance": ["Banking", "Insurance", "Capital Market"],
      "Business Organization and Management": ["Management", "Leadership", "Human Resource Management"],
      "Marketing": ["Marketing Essentials"]
    },
    "Humanities": {
      "Economics": ["Microeconomics", "Macroeconomics", "International Trade"],
      "Civics and Good Governance": ["Constitution", "Governance", "Human Rights"],
      "Sociology": ["Society", "Culture", "Socialization", "Social Problems"],
      "Geography": ["Earth Structure", "Climate", "Population", "Environment"]
    }
  }
};

export default function AcademicPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selection, setSelection] = useState({
    medium: '',
    class: '',
    group: '',
    subject: '',
    topics: [] as string[]
  });

  const mediums = [
    { name: 'Bangla Version', desc: 'National Curriculum (NCTB) in Bangla' },
    { name: 'English Version', desc: 'National Curriculum (NCTB) in English' },
    { name: 'English Medium', desc: 'Edexcel / Cambridge Curriculum' }
  ];
  
  const classesList = Object.keys(ACADEMIC_CURRICULUM);

  const getSubjects = () => {
    if (!selection.class) return [];
    const classData = ACADEMIC_CURRICULUM[selection.class];
    if (classData.groups) {
      const common = Object.keys(classData.Common || {});
      const groupSpecific = selection.group ? Object.keys(classData[selection.group] || {}) : [];
      return [...common, ...groupSpecific];
    }
    return Object.keys(classData);
  };

  const getTopics = () => {
    if (!selection.class || !selection.subject) return [];
    const classData = ACADEMIC_CURRICULUM[selection.class];
    if (classData.groups) {
      const allPossible = { ...(classData.Common || {}), ...(classData[selection.group] || {}) };
      return allPossible[selection.subject] || [];
    }
    return classData[selection.subject] || [];
  };

  const handleNextStep = (field: string, value: any) => {
    const newSelection = { ...selection, [field]: value };
    setSelection(newSelection);
    
    // Jump to group selection if it's 9-12
    if (field === 'class' && ACADEMIC_CURRICULUM[value].groups) {
      setStep(3);
    } else if (field === 'group' || (field === 'class' && !ACADEMIC_CURRICULUM[value].groups)) {
      setStep(4);
    } else {
      setStep(step + 1);
    }
  };

  const handleToggleTopic = (topic: string) => {
    setSelection(prev => {
      if (topic === 'Whole Book') {
        return { ...prev, topics: prev.topics.includes('Whole Book') ? [] : ['Whole Book'] };
      }
      const newTopics = prev.topics.includes(topic) 
        ? prev.topics.filter(t => t !== topic) 
        : [...prev.topics.filter(t => t !== 'Whole Book'), topic];
      return { ...prev, topics: newTopics };
    });
  };

  const handleBack = () => {
    if (step === 4 && selection.class && ACADEMIC_CURRICULUM[selection.class].groups) {
      setStep(3);
    } else if (step === 3) {
      setStep(2);
    } else {
      setStep(step - 1);
    }
  };

  const startExam = () => {
    router.push('/exam-hub');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-6 py-20 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline mb-4">Academic Portal</h1>
          <p className="text-muted-foreground text-lg">Personalized NCTB exam preparation for all classes.</p>
        </div>

        <div className="flex justify-between items-center mb-12 max-w-md mx-auto">
          {[1, 2, 3, 4, 5].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${step >= s ? 'bg-primary text-white' : 'bg-muted text-muted-foreground'}`}>
                {s}
              </div>
              {s < 5 && <div className={`h-1 w-6 rounded-full ${step > s ? 'bg-primary' : 'bg-muted'}`} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mediums.map((m) => (
                <Card key={m.name} className="rounded-[24px] cursor-pointer hover:border-primary border-2 border-transparent transition-all shadow-lg overflow-hidden group" onClick={() => handleNextStep('medium', m.name)}>
                  <CardContent className="p-8 text-center flex flex-col items-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Book className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 leading-tight">{m.name}</h3>
                    <p className="text-sm text-muted-foreground">{m.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <Button variant="ghost" onClick={handleBack} className="gap-2"><ArrowLeft className="w-4 h-4" /> Back</Button>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {classesList.map((c) => (
                  <Card key={c} className="rounded-[20px] cursor-pointer hover:bg-primary hover:text-white transition-all border-none shadow-md" onClick={() => handleNextStep('class', c)}>
                    <CardContent className="p-6 text-center font-bold">{c}</CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <Button variant="ghost" onClick={handleBack} className="gap-2"><ArrowLeft className="w-4 h-4" /> Back</Button>
              <h2 className="text-2xl font-bold text-center mb-8">Select Your Group</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {ACADEMIC_CURRICULUM[selection.class]?.groups?.map((g: string) => (
                  <Card key={g} className="rounded-[24px] cursor-pointer hover:border-accent border-2 border-transparent transition-all shadow-lg" onClick={() => handleNextStep('group', g)}>
                    <CardContent className="p-8 text-center flex flex-col items-center">
                      <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                        <Users className="w-6 h-6 text-accent" />
                      </div>
                      <span className="font-bold text-lg">{g}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <Button variant="ghost" onClick={handleBack} className="gap-2"><ArrowLeft className="w-4 h-4" /> Back</Button>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {getSubjects().map((s) => (
                  <Card key={s} className="rounded-[20px] cursor-pointer border hover:border-accent hover:shadow-xl transition-all" onClick={() => handleNextStep('subject', s)}>
                    <CardContent className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
                          <GraduationCap className="text-accent w-6 h-6" />
                        </div>
                        <span className="font-bold text-lg">{s}</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div key="step5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
              <div className="flex items-center justify-between">
                <Button variant="ghost" onClick={handleBack} className="gap-2"><ArrowLeft className="w-4 h-4" /> Back</Button>
                <div className="text-sm font-bold bg-primary/10 text-primary px-4 py-1.5 rounded-full">{selection.subject} Chapters</div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card 
                  className={`rounded-[20px] cursor-pointer border-2 transition-all ${selection.topics.includes('Whole Book') ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/50'}`}
                  onClick={() => handleToggleTopic('Whole Book')}
                >
                  <CardContent className="p-6 flex items-center gap-4">
                    {selection.topics.includes('Whole Book') ? <CheckSquare className="text-primary" /> : <Square className="text-muted-foreground" />}
                    <span className="font-bold text-xl text-primary">Full NCTB Book</span>
                  </CardContent>
                </Card>

                {getTopics().map((topic) => (
                  <Card 
                    key={topic} 
                    className={`rounded-[20px] cursor-pointer border-2 transition-all ${selection.topics.includes(topic) ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/30'}`}
                    onClick={() => handleToggleTopic(topic)}
                  >
                    <CardContent className="p-6 flex items-center gap-4">
                      {selection.topics.includes(topic) ? <CheckSquare className="text-primary" /> : <Square className="text-muted-foreground" />}
                      <span className="font-semibold">{topic}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Button 
                onClick={startExam} 
                disabled={selection.topics.length === 0} 
                className="w-full h-14 rounded-2xl text-lg font-bold shadow-xl"
              >
                Proceed to Exam Hub
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
