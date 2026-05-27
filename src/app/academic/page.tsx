"use client";

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, GraduationCap, ArrowLeft, Book, CheckSquare, Square, Users, Globe } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/app-context';
import { translations } from '@/lib/translations';

const ACADEMIC_DATA: Record<string, any> = {
  "Bangla Version": {
    "Class 1": {
      "Amar Bangla Boi": ["বর্ণ পরিচয়", "শব্দ গঠন", "ছোট গল্প", "ছড়া", "প্রাণী পরিচিতি", "পরিবার", "প্রকৃতি", "দেশপ্রেম"],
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
  },
  "English Version": {},
  "Cambridge": {
    "Primary (Class 1-5)": {
      "English": ["Reading Skills", "Writing Skills", "Grammar", "Vocabulary", "Creative Writing", "Comprehension"],
      "Mathematics": ["Numbers", "Addition and Subtraction", "Multiplication and Division", "Fractions", "Geometry", "Measurement", "Data Handling"],
      "Science": ["Living Things", "Materials", "Forces and Motion", "Energy", "Earth and Space"],
      "Global Perspectives": ["Family", "Community", "Environment", "Culture", "Communication"],
      "ICT / Computing": ["Computer Basics", "Typing Skills", "Coding Basics", "Internet Safety"]
    },
    "Lower Secondary (6-8)": {
      "English": ["Fiction", "Non-fiction", "Directed Writing", "Grammar", "Speaking Skills"],
      "Mathematics": ["Algebra", "Ratio and Proportion", "Percentages", "Geometry", "Statistics", "Probability"],
      "Science": ["Cells", "Chemical Reactions", "Forces", "Electricity", "Ecosystems", "Reproduction"],
      "Computing": ["Programming", "Data Representation", "Networks", "Cyber Security"],
      "Global Perspectives": ["Sustainability", "Globalization", "Media", "Technology", "Ethics"]
    },
    "IGCSE / O Level (9-10)": {
      "English Language": ["Reading Comprehension", "Summary Writing", "Directed Writing", "Descriptive Writing", "Narrative Writing"],
      "Mathematics": ["Algebra", "Geometry", "Trigonometry", "Statistics", "Probability", "Functions"],
      "Physics": ["Motion", "Forces", "Energy", "Thermal Physics", "Waves", "Electricity", "Atomic Physics"],
      "Chemistry": ["Experimental Chemistry", "Atomic Structure", "Bonding", "Stoichiometry", "Acids and Bases", "Organic Chemistry"],
      "Biology": ["Cell Structure", "Nutrition", "Respiration", "Coordination", "Reproduction", "Ecology", "Inheritance"],
      "Accounting": ["Principles of Accounting", "Ledger", "Trial Balance", "Financial Statements"],
      "Business Studies": ["Business Activity", "Marketing", "Finance", "Human Resources", "Operations Management"],
      "Economics": ["Basic Economic Problem", "Demand and Supply", "Market System", "Government and Economy", "International Trade"],
      "Computer Science": ["Data Representation", "Hardware and Software", "Programming", "Databases", "Networks", "Cyber Security"]
    },
    "AS & A Level (11-12)": {
      "Mathematics": ["Pure Mathematics", "Mechanics", "Statistics", "Probability", "Differential Calculus", "Integration"],
      "Physics": ["Measurements", "Kinematics", "Dynamics", "Electricity", "Quantum Physics", "Nuclear Physics"],
      "Chemistry": ["Atomic Structure", "Chemical Bonding", "Energetics", "Equilibrium", "Organic Chemistry", "Analytical Techniques"],
      "Biology": ["Cell Structure", "Biological Molecules", "Genetics", "Evolution", "Biotechnology", "Immunology"],
      "Economics": ["Microeconomics", "Macroeconomics", "International Trade"],
      "Business": ["Business Structure", "Leadership", "Marketing", "Finance", "Strategic Management"],
      "Accounting": ["Partnership Accounts", "Company Accounts", "Cost Accounting", "Financial Analysis"],
      "Computer Science": ["Programming", "Algorithms", "Data Structures", "Databases", "Networking", "Artificial Intelligence Basics"],
      "English Language": ["Language Analysis", "Writing Skills", "Critical Reading", "Argumentative Writing"]
    }
  },
  "Edexcel": {
    "Primary (Class 1-5)": {
      "English": ["Reading Comprehension", "Phonics and Spelling", "Vocabulary Building", "Grammar Basics", "Creative Writing"],
      "Mathematics": ["Number Sense", "Addition and Subtraction", "Multiplication and Division", "Fractions and Decimals", "Measurement", "Geometry"],
      "Science": ["Living Things", "Materials and Properties", "Forces and Movement", "Energy", "Earth and Space", "Human Body"],
      "Global Citizenship": ["Family and Community", "Environment Awareness", "Culture and Diversity", "Health and Safety"],
      "ICT": ["Computer Parts", "Using Keyboard and Mouse", "Basic Software", "Internet Safety", "Simple Coding"]
    },
    "Lower Secondary (6-8)": {
      "English": ["Fiction and Non-fiction Reading", "Summary Writing", "Grammar in Context", "Paragraph Writing", "Speech and Presentation"],
      "Mathematics": ["Integers and Rational Numbers", "Algebra Introduction", "Ratio and Proportion", "Geometry", "Statistics", "Probability"],
      "Science": ["Cells and Organisation", "Classification", "Chemical Reactions", "Forces and Motion", "Electricity", "Ecology"],
      "Computing": ["Algorithms", "Programming Basics", "Data Representation", "Internet and Networks", "Cyber Safety"],
      "Humanities": ["Society and Culture", "Environment and Sustainability", "Global Issues", "Citizenship and Ethics"]
    },
    "IGCSE / O Level (9-10)": {
      "English Language": ["Reading Comprehension", "Summary Writing", "Directed Writing", "Descriptive Writing", "Narrative Writing"],
      "Mathematics": ["Number System", "Algebra", "Geometry", "Trigonometry", "Graphs and Functions", "Statistics", "Probability"],
      "Physics": ["Motion and Forces", "Energy, Work and Power", "Waves", "Light and Sound", "Electricity", "Atomic Physics"],
      "Chemistry": ["States of Matter", "Atomic Structure", "Chemical Bonding", "Stoichiometry", "Acids and Bases", "Organic Chemistry"],
      "Biology": ["Cell Structure", "Nutrition and Digestion", "Respiration", "Transport Systems", "Reproduction", "Genetics", "Ecology"],
      "Business Studies": ["Business Activity", "Organisation and Management", "Marketing", "Finance", "Operations"],
      "Economics": ["Basic Economic Problem", "Demand and Supply", "Market Structure", "Government Intervention", "International Trade"],
      "Computer Science": ["Data Representation", "Algorithms", "Programming", "Databases", "Networking", "Cyber Security"]
    },
    "International A Level": {
      "Mathematics": ["Pure Mathematics", "Mechanics", "Statistics", "Calculus", "Trigonometry", "Vectors"],
      "Physics": ["Mechanics and Kinematics", "Electricity and Magnetism", "Waves", "Quantum Physics", "Nuclear Physics"],
      "Chemistry": ["Atomic Structure", "Bonding", "Energetics", "Equilibrium", "Organic Chemistry", "Analytical Techniques"],
      "Biology": ["Cell Biology", "Biological Molecules", "Genetics and Evolution", "Human Physiology", "Ecology", "Biotechnology"],
      "Economics": ["Microeconomics", "Macroeconomics", "Market Structures", "Inflation", "International Trade"],
      "Business": ["Business Environment", "Marketing Strategy", "Financial Management", "Human Resources", "Strategic Planning"],
      "Accounting": ["Financial Accounting", "Cost and Management Accounting", "Partnership Accounts", "Financial Analysis"],
      "Computer Science": ["Programming (Python/Java)", "Algorithms and Data Structures", "Databases", "Networks", "Artificial Intelligence"]
    }
  }
};

ACADEMIC_DATA["English Version"] = ACADEMIC_DATA["Bangla Version"];

export default function AcademicPage() {
  const router = useRouter();
  const { language, setExamSelection } = useApp();
  const t = translations[language];
  const [step, setStep] = useState(1);
  const [selection, setSelection] = useState({
    medium: '',
    class: '',
    group: '',
    subject: '',
    topics: [] as string[]
  });

  const mediums = [
    { name: 'Bangla Version', desc: language === 'en' ? 'NCTB Curriculum in Bangla' : 'এনসিটিবি কারিকুলাম (বাংলা)', icon: Book },
    { name: 'English Version', desc: language === 'en' ? 'NCTB Curriculum in English' : 'এনসিটিবি কারিকুলাম (ইংরেজি)', icon: Globe },
    { name: 'Cambridge', desc: language === 'en' ? 'Cambridge International' : 'ক্যামব্রিজ ইন্টারন্যাশনাল', icon: GraduationCap },
    { name: 'Edexcel', desc: language === 'en' ? 'Pearson Edexcel' : 'পিয়ারসন এডেক্সেল', icon: Users }
  ];
  
  const getLevels = () => {
    if (!selection.medium) return [];
    return Object.keys(ACADEMIC_DATA[selection.medium] || {});
  };

  const getSubjects = () => {
    if (!selection.medium || !selection.class) return [];
    const levelData = ACADEMIC_DATA[selection.medium][selection.class];
    if (levelData.groups) {
      const common = Object.keys(levelData.Common || {});
      const groupSpecific = selection.group ? Object.keys(levelData[selection.group] || {}) : [];
      return [...common, ...groupSpecific];
    }
    return Object.keys(levelData);
  };

  const getTopics = () => {
    if (!selection.medium || !selection.class || !selection.subject) return [];
    const levelData = ACADEMIC_DATA[selection.medium][selection.class];
    if (levelData.groups) {
      const allPossible = { ...(levelData.Common || {}), ...(levelData[selection.group] || {}) };
      return allPossible[selection.subject] || [];
    }
    return levelData[selection.subject] || [];
  };

  const handleNextStep = (field: string, value: any) => {
    const newSelection = { ...selection, [field]: value };
    setSelection(newSelection);
    
    if (field === 'class') {
      const levelData = ACADEMIC_DATA[selection.medium][value];
      if (levelData.groups) {
        setStep(3);
      } else {
        setStep(4);
      }
    } else if (field === 'group') {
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

  const handleProceedToExam = () => {
    setExamSelection({
      category: 'Academic',
      medium: selection.medium,
      class: selection.class,
      group: selection.group,
      subject: selection.subject,
      topics: selection.topics
    });
    router.push('/exam-hub');
  };

  const handleBack = () => {
    if (step === 4 && selection.class && ACADEMIC_DATA[selection.medium][selection.class].groups) {
      setStep(3);
    } else if (step === 3) {
      setStep(2);
    } else {
      setStep(step - 1);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-6 py-20 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold font-headline mb-4">{t.academic} {language === 'en' ? 'Portal' : 'পোর্টাল'}</h1>
          <p className="text-muted-foreground text-lg">{language === 'en' ? 'Personalized NCTB & English Medium exam preparation.' : 'ব্যক্তিগতকৃত এনসিটিবি ও ইংলিশ মিডিয়াম পরীক্ষার প্রস্তুতি।'}</p>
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
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mediums.map((m) => (
                <Card key={m.name} className="rounded-[24px] cursor-pointer hover:border-primary border-2 border-transparent transition-all shadow-lg overflow-hidden group" onClick={() => handleNextStep('medium', m.name)}>
                  <CardContent className="p-8 text-center flex flex-col items-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <m.icon className="w-8 h-8 text-primary" />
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
              <Button variant="ghost" onClick={handleBack} className="gap-2"><ArrowLeft className="w-4 h-4" /> {t.back}</Button>
              <h2 className="text-2xl font-bold text-center mb-8">{t.selectLevel}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {getLevels().map((c) => (
                  <Card key={c} className="rounded-[20px] cursor-pointer hover:bg-primary hover:text-white transition-all border-none shadow-md" onClick={() => handleNextStep('class', c)}>
                    <CardContent className="p-6 text-center font-bold">{c}</CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <Button variant="ghost" onClick={handleBack} className="gap-2"><ArrowLeft className="w-4 h-4" /> {t.back}</Button>
              <h2 className="text-2xl font-bold text-center mb-8">{t.selectGroup}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {ACADEMIC_DATA[selection.medium][selection.class]?.groups?.map((g: string) => (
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
              <Button variant="ghost" onClick={handleBack} className="gap-2"><ArrowLeft className="w-4 h-4" /> {t.back}</Button>
              <h2 className="text-2xl font-bold text-center mb-8">{t.selectSubject}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {getSubjects().map((s) => (
                  <Card key={s} className="rounded-[20px] cursor-pointer border hover:border-accent hover:shadow-xl transition-all" onClick={() => handleNextStep('subject', s)}>
                    <CardContent className="p-6 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center">
                          <Book className="text-accent w-6 h-6" />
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
                <Button variant="ghost" onClick={handleBack} className="gap-2"><ArrowLeft className="w-4 h-4" /> {t.back}</Button>
                <div className="text-sm font-bold bg-primary/10 text-primary px-4 py-1.5 rounded-full">{selection.subject} {language === 'en' ? 'Chapters' : 'অধ্যায়সমূহ'}</div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card 
                  className={`rounded-[20px] cursor-pointer border-2 transition-all ${selection.topics.includes('Whole Book') ? 'border-primary bg-primary/5' : 'border-muted hover:border-primary/50'}`}
                  onClick={() => handleToggleTopic('Whole Book')}
                >
                  <CardContent className="p-6 flex items-center gap-4">
                    {selection.topics.includes('Whole Book') ? <CheckSquare className="text-primary" /> : <Square className="text-muted-foreground" />}
                    <span className="font-bold text-xl text-primary">{t.fullBook}</span>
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
                onClick={handleProceedToExam} 
                disabled={selection.topics.length === 0} 
                className="w-full h-14 rounded-2xl text-lg font-bold shadow-xl"
              >
                {t.proceed}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
