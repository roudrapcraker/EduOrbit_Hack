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
  { id: 'gj-bn-3', category: 'Gov Jobs', subject: 'Bangla', q: 'বাংলা গদ্যের জনক বলা হয় কাকে?', options: ['রবীন্দ্রনাথ ঠাকুর', 'ঈশ্বরচন্দ্র বিদ্যাসাগর', 'প্রমথ চৌধুরী', 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়'], correct: 1, explanation: 'ঈশ্বরচন্দ্র বিদ্যাসাগরকে বাংলা গদ্যের জনক বলা হয়।', topic: 'History of Literature' },
  
  // --- GOV JOBS: GK BANGLADESH ---
  { id: 'gj-gk-1', category: 'Gov Jobs', subject: 'GK BD', q: 'বাংলাদেশের সর্বউত্তরের জেলা কোনটি?', options: ['পঞ্চগড়', 'ঠাকুরগাঁও', 'দিনাজপুর', 'নীলফামারী'], correct: 0, explanation: 'পঞ্চগড় বাংলাদেশের সর্বউত্তরের জেলা।', topic: 'Geography' },
  { id: 'gj-gk-2', category: 'Gov Jobs', subject: 'GK BD', q: 'মুজিবনগর সরকার কত তারিখে গঠিত হয়?', options: ['১০ এপ্রিল ১৯৭১', '১৭ এপ্রিল ১৯৭১', '২৬ মার্চ ১৯৭১', '১৬ ডিসেম্বর ১৯৭১'], correct: 0, explanation: '১৯৭১ সালের ১০ এপ্রিল মুজিবনগর সরকার গঠিত হয়।', topic: 'History' },
  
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
  { 
    id: 'gj-bn-w-2', 
    category: 'Gov Jobs', 
    subject: 'Bangla', 
    q: 'বাংলা সাহিত্যে রবীন্দ্রনাথ ঠাকুরের অবদান আলোচনা করুন।', 
    correctAnswer: 'রবীন্দ্রনাথ ঠাকুর বাংলা সাহিত্যের আধুনিক যুগের প্রধান স্থপতি। তিনি ছোটগল্প, কবিতা, উপন্যাস, নাটক ও গানে নতুন মাত্রা যোগ করেন। ১৯১৩ সালে গীতাঞ্জলি কাব্যের জন্য তিনি নোবেল পুরস্কার পান।',
    topic: 'Literature',
    explanation: 'নোবেল পুরস্কার, সাহিত্যের বিভিন্ন শাখায় পদচারণা এবং আধুনিকায়ন আলোচনা করতে হবে।'
  },

  // --- ACADEMIC: SCIENCE / PHYSICS ---
  { id: 'ac-sci-1', category: 'Academic', subject: 'Science', q: 'What is the chemical symbol for Water?', options: ['O2', 'H2O', 'CO2', 'HO2'], correct: 1, explanation: 'H2O consists of two Hydrogen atoms and one Oxygen atom.', topic: 'Chemistry' },
  { id: 'ac-phy-1', category: 'Academic', subject: 'Physics', q: 'What is the value of gravitational acceleration (g) on Earth?', options: ['9.8 m/s²', '10.5 m/s²', '8.9 m/s²', '12 m/s²'], correct: 0, explanation: 'The standard value of g is 9.8 m/s².', topic: 'Mechanics' },
  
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
  { id: 'ad-bio-2', category: 'Admission', subject: 'Biology', q: 'নিচের কোনটি কোষের শক্তিঘর (Powerhouse of the Cell) নামে পরিচিত?', options: ['নিউক্লিয়াস', 'রাইবোসোম', 'মাইটোকন্ড্রিয়া', 'লাইসোসোম'], correct: 2, explanation: 'মাইটোকন্ড্রিয়াকে কোষের শক্তিঘর বলা হয়।', topic: 'Cell Biology' },
  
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
  { id: 'sk-wd-2', category: 'Skills', subject: 'Web Development', q: 'Which CSS property is used to change the background color?', options: ['color', 'bg-color', 'background-color', 'hex-color'], correct: 2, topic: 'CSS' },
  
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
