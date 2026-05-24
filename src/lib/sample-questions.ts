export interface SampleQuestion {
  id: string;
  category: 'Academic' | 'Admission' | 'Gov Jobs' | 'Skills';
  subject: string;
  q: string;
  options?: string[];
  correct?: number;
  explanation?: string;
}

export const SAMPLE_QUESTIONS: SampleQuestion[] = [
  // --- GOV JOBS: BCS BANGLA ---
  { id: 'gj-bn-1', category: 'Gov Jobs', subject: 'Bangla', q: 'বাংলাদেশের জাতীয় কবি কে?', options: ['রবীন্দ্রনাথ ঠাকুর', 'কাজী নজরুল ইসলাম', 'জীবনানন্দ দাশ', 'সুকান্ত ভট্টাচার্য'], correct: 1 },
  { id: 'gj-bn-2', category: 'Gov Jobs', subject: 'Bangla', q: '“আমার সোনার বাংলা” গানটি কে রচনা করেন?', options: ['নজরুল ইসলাম', 'রবীন্দ্রনাথ ঠাকুর', 'লালন শাহ', 'জসীমউদ্দীন'], correct: 1 },
  { id: 'gj-bn-3', category: 'Gov Jobs', subject: 'Bangla', q: 'বাংলা বর্ণমালায় স্বরবর্ণ কয়টি?', options: ['৯', '১০', '১১', '১২'], correct: 2 },
  { id: 'gj-bn-4', category: 'Gov Jobs', subject: 'Bangla', q: '“পদ্মা নদীর মাঝি” উপন্যাসের লেখক কে?', options: ['শরৎচন্দ্র', 'মানিক বন্দ্যোপাধ্যায়', 'বিভূতিভূষণ', 'জসীমউদ্দীন'], correct: 1 },
  { id: 'gj-bn-5', category: 'Gov Jobs', subject: 'Bangla', q: '“সোনার তরী” কার কাব্যগ্রন্থ?', options: ['রবীন্দ্রনাথ ঠাকুর', 'নজরুল ইসলাম', 'জীবনানন্দ দাশ', 'মাইকেল মধুসূদন'], correct: 0 },

  // --- GOV JOBS: BCS MATH ---
  { id: 'gj-ma-1', category: 'Gov Jobs', subject: 'Math', q: 'What is 15 + 17?', options: ['30', '31', '32', '33'], correct: 2 },
  { id: 'gj-ma-2', category: 'Gov Jobs', subject: 'Math', q: 'What is 9 × 7?', options: ['56', '63', '72', '49'], correct: 1 },
  { id: 'gj-ma-3', category: 'Gov Jobs', subject: 'Math', q: 'Solve: x + 8 = 15', options: ['5', '6', '7', '8'], correct: 2 },

  // --- ACADEMIC: SCIENCE ---
  { id: 'ac-sci-1', category: 'Academic', subject: 'Science', q: 'What is the chemical symbol for Water?', options: ['O2', 'H2O', 'CO2', 'HO2'], correct: 1 },
  { id: 'ac-sci-2', category: 'Academic', subject: 'Science', q: 'Which planet is known as the Red Planet?', options: ['Earth', 'Mars', 'Jupiter', 'Saturn'], correct: 1 },

  // --- ADMISSION: MEDICAL ---
  { id: 'ad-bio-1', category: 'Admission', subject: 'Biology', q: 'মানবদেহের দীর্ঘতম অস্থির নাম কী?', options: ['হিউমারাস', 'ফিমার', 'টিবিয়া', 'ফিবুলা'], correct: 1 },
  { id: 'ad-bio-2', category: 'Admission', subject: 'Biology', q: 'রক্তের গ্রুপ কয়টি?', options: ['২টি', '৩টি', '৪টি', '৫টি'], correct: 2 },

  // --- SKILLS: WEB DEV ---
  { id: 'sk-wd-1', category: 'Skills', subject: 'Web Development', q: 'What does HTML stand for?', options: ['High Tech Multi Language', 'Hyper Text Markup Language', 'Hyper Tool Main Link', 'Hyper Transfer Mode Language'], correct: 1 },
  { id: 'sk-wd-2', category: 'Skills', subject: 'Web Development', q: 'Which CSS property is used to change text color?', options: ['font-color', 'text-style', 'color', 'background-color'], correct: 2 },

  // --- WRITTEN SAMPLES (Academic/Admission/Gov Jobs) ---
  { id: 'w-1', category: 'Academic', subject: 'English', q: 'Write a short paragraph about your school.' },
  { id: 'w-2', category: 'Gov Jobs', subject: 'Bangla', q: 'ভাষা আন্দোলনের গুরুত্ব সংক্ষেপে আলোচনা করুন।' },
  { id: 'w-3', category: 'Skills', subject: 'Web Development', q: 'Explain the difference between Client-Side and Server-Side rendering.' },
  { id: 'w-4', category: 'Admission', subject: 'Physics', q: 'State Newton\'s Second Law of Motion and explain its significance.' }
];

export const getQuestionsForSelection = (category: string, subject?: string) => {
  let filtered = SAMPLE_QUESTIONS.filter(q => q.category === category);
  if (subject) {
    const subFiltered = filtered.filter(q => q.subject.toLowerCase().includes(subject.toLowerCase()));
    if (subFiltered.length > 0) filtered = subFiltered;
  }
  return filtered;
};
