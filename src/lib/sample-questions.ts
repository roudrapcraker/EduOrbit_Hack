
export interface SampleQuestion {
  id: string;
  category: string;
  subject: string;
  q: string;
  options?: string[];
  correct?: number;
  explanation?: string;
}

export const SAMPLE_QUESTIONS: SampleQuestion[] = [
  // ACADEMIC - BANGLA
  {
    id: 'ac-bn-1',
    category: 'Academic',
    subject: 'Bangla',
    q: 'বাংলা সনেটের জনক কে?',
    options: ['রবীন্দ্রনাথ ঠাকুর', 'কাজী নজরুল ইসলাম', 'মাইকেল মধুসূদন দত্ত', 'জসীমউদ্দীন'],
    correct: 2
  },
  // ACADEMIC - MATH
  {
    id: 'ac-ma-1',
    category: 'Academic',
    subject: 'Mathematics',
    q: 'x + 5 = 12 হলে, x এর মান কত?',
    options: ['5', '7', '12', '17'],
    correct: 1
  },
  // ADMISSION - MEDICAL
  {
    id: 'ad-med-1',
    category: 'Admission',
    subject: 'Biology',
    q: 'মানবদেহের দীর্ঘতম অস্থির নাম কী?',
    options: ['হিউমারাস', 'ফিমার', 'টিবিয়া', 'ফিবুলা'],
    correct: 1
  },
  // ADMISSION - ENGINEERING
  {
    id: 'ad-eng-1',
    category: 'Admission',
    subject: 'Physics',
    q: 'বলের একক কোনটি?',
    options: ['জুল', 'ওয়াট', 'নিউটন', 'প্যাসকেল'],
    correct: 2
  },
  // GOV JOBS - BCS (Real Demo Questions)
  {
    id: 'gj-bcs-bd-1',
    category: 'Gov Jobs',
    subject: 'GK BD',
    q: "বঙ্গবন্ধুকে 'জাতির জনক' উপাধি দেওয়া হয় কবে?",
    options: ['৩ মার্চ ১৯৭১', '৭ মার্চ ১৯৭১', '২৬ মার্চ ১৯৭১', '১০ এপ্রিল ১৯৭১'],
    correct: 0,
    explanation: '৩ মার্চ ১৯৭১ সালে পল্টন ময়দানে আ স ম আবদুর রব বঙ্গবন্ধুকে জাতির জনক উপাধি প্রদান করেন।'
  },
  {
    id: 'gj-bcs-bn-1',
    category: 'Gov Jobs',
    subject: 'Bangla',
    q: 'চর্যাপদ কোন ছন্দে লেখা?',
    options: ['অক্ষরবৃত্ত', 'মাত্রাবৃত্ত', 'স্বরবৃত্ত', 'ছন্দহীন'],
    correct: 1,
    explanation: 'চর্যাপদ প্রধানত মাত্রাবৃত্ত ছন্দে রচিত।'
  },
  {
    id: 'gj-bcs-int-1',
    category: 'Gov Jobs',
    subject: 'GK Int',
    q: 'লিগ অফ নেশনস (League of Nations) কত সালে বিলুপ্ত হয়?',
    options: ['১৯৪৫', '১৯৪৬', '১৯৪৭', '১৯৪৮'],
    correct: 1,
    explanation: '২০ এপ্রিল ১৯৪৬ সালে লিগ অফ নেশনস আনুষ্ঠানিকভাবে বিলুপ্ত হয়।'
  },
  {
    id: 'gj-bcs-en-1',
    category: 'Gov Jobs',
    subject: 'English',
    q: 'Which one is the correct sentence?',
    options: [
      'Yesterday, he has gone home',
      'Yesterday, he went home',
      'Yesterday, he had gone home',
      'Yesterday, he goes home'
    ],
    correct: 1,
    explanation: 'Yesterday indicates past indefinite tense, so the verb should be "went".'
  },
  {
    id: 'gj-bcs-ma-1',
    category: 'Gov Jobs',
    subject: 'Math',
    q: '১ থেকে ১০০ পর্যন্ত মৌলিক সংখ্যা কয়টি?',
    options: ['২৪টি', '২৫টি', '২৬টি', '২৭টি'],
    correct: 1,
    explanation: '১ থেকে ১০০ পর্যন্ত মোট ২৫টি মৌলিক সংখ্যা রয়েছে।'
  },
  {
    id: 'gj-bcs-ict-1',
    category: 'Gov Jobs',
    subject: 'ICT',
    q: 'নিচের কোনটি ইনপুট ডিভাইস?',
    options: ['প্রিন্টার', 'মনিটর', 'মাউস', 'স্পিকার'],
    correct: 2,
    explanation: 'মাউস একটি ইনপুট ডিভাইস, বাকিগুলো আউটপুট ডিভাইস।'
  },
  {
    id: 'gj-bcs-geo-1',
    category: 'Gov Jobs',
    subject: 'Ethics & Geography',
    q: 'বাংলাদেশের একমাত্র প্রবাল দ্বীপ কোনটি?',
    options: ['সন্দ্বীপ', 'হাতিয়া', 'সেন্ট মার্টিন', 'কুতুবদিয়া'],
    correct: 2
  },
  // SKILLS - WEB DEV
  {
    id: 'sk-wd-1',
    category: 'Skills',
    subject: 'Web Development',
    q: 'What does HTML stand for?',
    options: ['High Tech Multi Language', 'Hyper Text Markup Language', 'Hyper Tool Main Link', 'Hyper Transfer Mode Language'],
    correct: 1
  },
  // SKILLS - IELTS
  {
    id: 'sk-ielts-1',
    category: 'Skills',
    subject: 'IELTS Preparation',
    q: 'Which section of the IELTS exam tests your ability to identify the main ideas and supporting details in a passage?',
    options: ['Speaking', 'Listening', 'Reading', 'Writing'],
    correct: 2
  }
];

export const getQuestionsForSelection = (category: string, subject?: string) => {
  let filtered = SAMPLE_QUESTIONS.filter(q => q.category === category);
  if (subject) {
    const subFiltered = filtered.filter(q => q.subject.toLowerCase().includes(subject.toLowerCase()));
    if (subFiltered.length > 0) filtered = subFiltered;
  }
  return filtered;
};
