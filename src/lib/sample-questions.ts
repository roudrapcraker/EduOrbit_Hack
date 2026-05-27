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
    // Find index of the correct answer string in the options array
    const correctIndex = qObj.options.indexOf(qObj.answer);
    processedClass1Questions.push({
      id: `c1-${sectionIdx}-${qIdx}`,
      category: 'Academic',
      class: 'Class 1',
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
  
  // --- ADMISSION: MEDICAL BIOLOGY ---
  { id: 'adm-bio-1', category: 'Admission', subject: 'Biology', q: 'Which organ is responsible for filtering blood?', options: ['Heart', 'Lungs', 'Kidneys', 'Liver'], correct: 2, explanation: 'The kidneys filter waste products from the blood to produce urine.', topic: 'Human Physiology' },
  
  // --- SKILLS: WEB DEV ---
  { id: 'sk-web-1', category: 'Skills', subject: 'Web Development', q: 'What does CSS stand for?', options: ['Creative Style Sheets', 'Cascading Style Sheets', 'Computer Style Sheets', 'Colorful Style Sheets'], correct: 1, explanation: 'Cascading Style Sheets (CSS) is used for styling web pages.', topic: 'HTML/CSS' }
];

/**
 * Retrieves questions based on selection, balancing multiple chapters in equal ratio.
 */
export const getQuestionsForSelection = (
  category: string, 
  subject?: string, 
  className?: string, 
  chapters?: string[], 
  requestedCount: number = 10
) => {
  let filtered = SAMPLE_QUESTIONS.filter(q => q.category === category);
  
  if (className) {
    const classId = className.replace('Class ', '').trim();
    filtered = filtered.filter(q => q.class === className || q.class === classId);
  }

  if (subject) {
    const searchSub = subject.toLowerCase().trim();
    filtered = filtered.filter(q => q.subject.toLowerCase().includes(searchSub));
  }

  // If no specific chapters or whole book, return filtered list (shuffled)
  if (!chapters || chapters.length === 0 || chapters.includes('Whole Book') || chapters.includes('All Topics') || chapters.includes('Whole Course')) {
    return filtered.sort(() => Math.random() - 0.5);
  }

  // Equal Ratio Logic: Group questions by chapter
  const chapterPools: Record<string, SampleQuestion[]> = {};
  chapters.forEach(ch => {
    const searchChapter = ch.trim();
    const pool = filtered.filter(q => 
      (q.chapter && q.chapter.trim() === searchChapter) || 
      (q.topic && q.topic.trim() === searchChapter)
    );
    if (pool.length > 0) {
      // Shuffle individual pools
      chapterPools[searchChapter] = pool.sort(() => Math.random() - 0.5);
    }
  });

  const activeChapters = Object.keys(chapterPools);
  if (activeChapters.length === 0) return [];

  const result: SampleQuestion[] = [];
  let currentChapterIdx = 0;

  // Round-robin selection to ensure equal ratio
  while (result.length < requestedCount) {
    let questionsAddedInLoop = 0;
    
    for (let i = 0; i < activeChapters.length; i++) {
      if (result.length >= requestedCount) break;
      
      const chName = activeChapters[i];
      const pool = chapterPools[chName];
      
      if (pool.length > 0) {
        result.push(pool.shift()!);
        questionsAddedInLoop++;
      }
    }

    // Break if all pools are exhausted
    if (questionsAddedInLoop === 0) break;
  }

  return result;
};
