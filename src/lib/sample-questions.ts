import class1Data from '@/firebase/class1.json';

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
  class?: string;
  chapter?: string;
}

// Convert Class 1 JSON data to SampleQuestion format
const processedClass1Questions: SampleQuestion[] = [];

class1Data.forEach((section: any, sectionIdx: number) => {
  section.questions.forEach((qObj: any, qIdx: number) => {
    const correctIndex = qObj.options.indexOf(qObj.answer);
    processedClass1Questions.push({
      id: `c1-${sectionIdx}-${qIdx}`,
      category: 'Academic',
      class: section.class,
      subject: section.subject,
      chapter: section.chapter,
      q: qObj.question,
      options: qObj.options,
      correct: correctIndex !== -1 ? correctIndex : 0,
      correctAnswer: qObj.answer,
      topic: section.chapter
    });
  });
});

export const SAMPLE_QUESTIONS: SampleQuestion[] = [
  ...processedClass1Questions,
  // --- GOV JOBS: BCS BANGLA ---
  { id: 'gj-bn-1', category: 'Gov Jobs', subject: 'Bangla', q: 'বাংলাদেশের জাতীয় কবি কে?', options: ['রবীন্দ্রনাথ ঠাকুর', 'কাজী নজরুল ইসলাম', 'জীবনানন্দ দাশ', 'সুকান্ত ভট্টাচার্য'], correct: 1, explanation: 'কাজী নজরুল ইসলাম বাংলাদেশের জাতীয় কবি।', topic: 'Literature' },
  { id: 'gj-bn-2', category: 'Gov Jobs', subject: 'Bangla', q: '“আমার সোনার বাংলা” গানটি কে রচনা করেন?', options: ['নজরুল ইসলাম', 'রবীন্দ্রনাথ ঠাকুর', 'লালন শাহ', 'জসীমউদ্দীন'], correct: 1, explanation: 'রবীন্দ্রনাথ ঠাকুর বাংলাদেশের জাতীয় সংগীতের রচয়িতা।', topic: 'National Symbols' },
  { id: 'gj-bn-3', category: 'Gov Jobs', subject: 'Bangla', q: 'বাংলা গদ্যের জনক বলা হয় কাকে?', options: ['রবীন্দ্রনাথ ঠাকুর', 'ঈশ্বরচন্দ্র বিদ্যাসাগর', 'প্রমথ চৌধুরী', 'বঙ্কিমচন্দ্র চট্টোপাধ্যায়'], correct: 1, explanation: 'ঈশ্বরচন্দ্র বিদ্যাসাগরকে বাংলা গদ্যের জনক বলা হয়।', topic: 'History of Literature' },
  
  // --- GOV JOBS: GK BANGLADESH ---
  { id: 'gj-gk-1', category: 'Gov Jobs', subject: 'GK BD', q: 'বাংলাদেশের সর্বউত্তরের জেলা কোনটি?', options: ['পঞ্চগড়', 'ঠাকুরগাঁও', 'দিনাজপুর', 'নীলফামারী'], correct: 0, explanation: 'পঞ্চগড় বাংলাদেশের সর্বউত্তরের জেলা।', topic: 'Geography' },
  { id: 'gj-gk-2', category: 'Gov Jobs', subject: 'GK BD', q: 'মুজিবনগর সরকার কত তারিখে গঠিত হয়?', options: ['১০ এপ্রিল ১৯৭১', '১৭ এপ্রিল ১৯৭১', '২৬ মার্চ ১৯৭১', '১৬ ডিসেম্বর ১৯৭১'], correct: 0, explanation: '১৯৭১ সালের ১০ এপ্রিল মুজিবনগর সরকার গঠিত হয়।', topic: 'History' },
  
  // --- ACADEMIC: SCIENCE / PHYSICS ---
  { id: 'ac-sci-1', category: 'Academic', subject: 'Science', q: 'What is the chemical symbol for Water?', options: ['O2', 'H2O', 'CO2', 'HO2'], correct: 1, explanation: 'H2O consists of two Hydrogen atoms and one Oxygen atom.', topic: 'Chemistry' },
  { id: 'ac-phy-1', category: 'Academic', subject: 'Physics', q: 'What is the value of gravitational acceleration (g) on Earth?', options: ['9.8 m/s²', '10.5 m/s²', '8.9 m/s²', '12 m/s²'], correct: 0, explanation: 'The standard value of g is 9.8 m/s².', topic: 'Mechanics' }
];

export const getQuestionsForSelection = (category: string, subject?: string, className?: string, chapter?: string) => {
  let filtered = SAMPLE_QUESTIONS.filter(q => q.category === category);
  
  if (className) {
    filtered = filtered.filter(q => q.class === className || q.class === className.replace('Class ', ''));
  }

  if (subject) {
    filtered = filtered.filter(q => q.subject.toLowerCase().includes(subject.toLowerCase()));
  }

  if (chapter && chapter !== 'Whole Book') {
    filtered = filtered.filter(q => q.chapter === chapter || q.topic === chapter);
  }

  return filtered;
};