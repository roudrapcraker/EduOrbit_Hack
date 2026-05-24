export interface SampleQuestion {
  id: string;
  category: 'Academic' | 'Admission' | 'Gov Jobs' | 'Skills';
  subject: string;
  q: string;
  options?: string[];
  correct?: number;
  correctAnswer?: string;
  explanation?: string;
  topic?: string;
}

export const SAMPLE_QUESTIONS: SampleQuestion[] = [
  // --- GOV JOBS: BCS BANGLA ---
  { id: 'gj-bn-1', category: 'Gov Jobs', subject: 'Bangla', q: 'বাংলাদেশের জাতীয় কবি কে?', options: ['রবীন্দ্রনাথ ঠাকুর', 'কাজী নজরুল ইসলাম', 'জীবনানন্দ দাশ', 'সুকান্ত ভট্টাচার্য'], correct: 1, explanation: 'কাজী নজরুল ইসলাম বাংলাদেশের জাতীয় কবি।', topic: 'Literature' },
  { id: 'gj-bn-2', category: 'Gov Jobs', subject: 'Bangla', q: '“আমার সোনার বাংলা” গানটি কে রচনা করেন?', options: ['নজরুল ইসলাম', 'রবীন্দ্রনাথ ঠাকুর', 'লালন শাহ', 'জসীমউদ্দীন'], correct: 1, explanation: 'রবীন্দ্রনাথ ঠাকুর বাংলাদেশের জাতীয় সংগীতের রচয়িতা।', topic: 'National Symbols' },
  
  // --- GOV JOBS: WRITTEN BANGLA ---
  { 
    id: 'gj-bn-w-1', 
    category: 'Gov Jobs', 
    subject: 'Bangla', 
    q: 'ভাষা আন্দোলনের গুরুত্ব সংক্ষেপে আলোচনা করুন।', 
    correctAnswer: '৫২-র ভাষা আন্দোলন ছিল বাঙালির অস্তিত্ব রক্ষার সংগ্রাম। এটি সাংস্কৃতিক চেতনা জাগিয়ে তোলে এবং পরবর্তী সকল রাজনৈতিক আন্দোলনের মূল ভিত্তি হিসেবে কাজ করে। ইউনেস্কো ২১শে ফেব্রুয়ারিকে আন্তর্জাতিক মাতৃভাষা দিবস হিসেবে স্বীকৃতি দিয়েছে।',
    topic: 'History',
    explanation: 'মূল পয়েন্টসমূহ: ১৯৫২ সালের প্রেক্ষাপট, ইউনেস্কো স্বীকৃতি, এবং রাজনৈতিক প্রভাব।'
  },

  // --- ACADEMIC: SCIENCE ---
  { id: 'ac-sci-1', category: 'Academic', subject: 'Science', q: 'What is the chemical symbol for Water?', options: ['O2', 'H2O', 'CO2', 'HO2'], correct: 1, explanation: 'H2O consists of two Hydrogen atoms and one Oxygen atom.', topic: 'Chemistry' },
  
  // --- ACADEMIC: WRITTEN ENGLISH ---
  { 
    id: 'ac-en-w-1', 
    category: 'Academic', 
    subject: 'English', 
    q: 'Write a short paragraph about your school in at least 100 words.', 
    correctAnswer: 'My school is a place of learning and joy. It has a big playground, a well-stocked library, and dedicated teachers. We learn various subjects and participate in sports. The environment is friendly and encourages us to grow intellectually.',
    topic: 'Composition',
    explanation: 'Evaluation Criteria: Grammar, Sentence Structure, and Vocabulary usage.'
  },

  // --- ADMISSION: MEDICAL BIOLOGY ---
  { id: 'ad-bio-1', category: 'Admission', subject: 'Biology', q: 'মানবদেহের দীর্ঘতম অস্থির নাম কী?', options: ['হিউমারাস', 'ফিমার', 'টিবিয়া', 'ফিবুলা'], correct: 1, explanation: 'ফিমার মানবদেহের দীর্ঘতম এবং শক্তিশালী অস্থি।', topic: 'Human Anatomy' },
  
  // --- ADMISSION: WRITTEN PHYSICS ---
  { 
    id: 'ad-phy-w-1', 
    category: 'Admission', 
    subject: 'Physics', 
    q: "State Newton's Second Law of Motion and derive F = ma.", 
    correctAnswer: "Newton's Second Law states that the rate of change of momentum of an object is proportional to the net force applied. Calculation: F = dp/dt = d(mv)/dt = m(dv/dt) = ma.",
    topic: 'Mechanics',
    explanation: 'Must include the mathematical derivation and clear statement of the law.'
  },

  // --- SKILLS: WEB DEVELOPMENT ---
  { id: 'sk-wd-1', category: 'Skills', subject: 'Web Development', q: 'What does HTML stand for?', options: ['High Tech Multi Language', 'Hyper Text Markup Language', 'Hyper Tool Main Link', 'Hyper Transfer Mode Language'], correct: 1, topic: 'Frontend' },
  
  // --- SKILLS: WRITTEN WEB DEV ---
  { 
    id: 'sk-wd-w-1', 
    category: 'Skills', 
    subject: 'Web Development', 
    q: 'Explain the difference between Client-Side and Server-Side rendering.', 
    correctAnswer: 'Client-Side Rendering (CSR) renders the content in the browser using JavaScript, while Server-Side Rendering (SSR) generates the full HTML for a page on the server in response to each request.',
    topic: 'NextJS / Architecture',
    explanation: 'Include points about SEO, initial load speed, and interactivity.'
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
