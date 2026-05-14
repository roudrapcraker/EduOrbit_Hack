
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
  // GOV JOBS - BCS
  {
    id: 'gj-bcs-1',
    category: 'Gov Jobs',
    subject: 'GK BD',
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
