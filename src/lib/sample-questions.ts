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
  // --- GOV JOBS: BCS BANGLA ---
  { id: 'gj-bn-1', category: 'Gov Jobs', subject: 'Bangla', q: 'বাংলাদেশের জাতীয় কবি কে?', options: ['রবীন্দ্রনাথ ঠাকুর', 'কাজী নজরুল ইসলাম', 'জীবনানন্দ দাশ', 'সুকান্ত ভট্টাচার্য'], correct: 1 },
  { id: 'gj-bn-2', category: 'Gov Jobs', subject: 'Bangla', q: '“আমার সোনার বাংলা” গানটি কে রচনা করেন?', options: ['নজরুল ইসলাম', 'রবীন্দ্রনাথ ঠাকুর', 'লালন শাহ', 'জসীমউদ্দীন'], correct: 1 },
  { id: 'gj-bn-3', category: 'Gov Jobs', subject: 'Bangla', q: 'বাংলা বর্ণমালায় স্বরবর্ণ কয়টি?', options: ['৯', '১০', '১১', '১২'], correct: 2 },
  { id: 'gj-bn-4', category: 'Gov Jobs', subject: 'Bangla', q: '“পদ্মা নদীর মাঝি” উপন্যাসের লেখক কে?', options: ['শরৎচন্দ্র', 'মানিক বন্দ্যোপাধ্যায়', 'বিভূতিভূষণ', 'জসীমউদ্দীন'], correct: 1 },
  { id: 'gj-bn-5', category: 'Gov Jobs', subject: 'Bangla', q: '“সোনার তরী” কার কাব্যগ্রন্থ?', options: ['রবীন্দ্রনাথ ঠাকুর', 'নজরুল ইসলাম', 'জীবনানন্দ দাশ', 'মাইকেল মধুসূদন'], correct: 0 },
  { id: 'gj-bn-6', category: 'Gov Jobs', subject: 'Bangla', q: 'বাংলা ভাষা আন্দোলনের সাল কত?', options: ['১৯৪৭', '১৯৫২', '১৯৬৯', '১৯৭১'], correct: 1 },
  { id: 'gj-bn-7', category: 'Gov Jobs', subject: 'Bangla', q: '“কবর” কবিতার রচয়িতা কে?', options: ['জসীমউদ্দীন', 'নজরুল', 'সুকান্ত', 'জীবনানন্দ'], correct: 0 },
  { id: 'gj-bn-8', category: 'Gov Jobs', subject: 'Bangla', q: 'বাংলা একাডেমি কোথায় অবস্থিত?', options: ['চট্টগ্রাম', 'ঢাকা', 'খুলনা', 'রাজশাহী'], correct: 1 },
  { id: 'gj-bn-9', category: 'Gov Jobs', subject: 'Bangla', q: '“বিদ্রোহী” কবিতার কবি কে?', options: ['রবীন্দ্রনাথ', 'কাজী নজরুল ইসলাম', 'জীবনানন্দ', 'সুকান্ত'], correct: 1 },
  { id: 'gj-bn-10', category: 'Gov Jobs', subject: 'Bangla', q: 'বাংলা ভাষার প্রথম ব্যাকরণ রচনা করেন কে?', options: ['ঈশ্বরচন্দ্র বিদ্যাসাগর', 'নাথানিয়েল হ্যালহেড', 'রবীন্দ্রনাথ', 'মাইকেল'], correct: 1 },

  // --- GOV JOBS: BCS ENGLISH ---
  { id: 'gj-en-1', category: 'Gov Jobs', subject: 'English', q: 'Choose the synonym of “Brave”', options: ['Coward', 'Courageous', 'Weak', 'Lazy'], correct: 1 },
  { id: 'gj-en-2', category: 'Gov Jobs', subject: 'English', q: 'What is the plural of “Mouse”?', options: ['Mouses', 'Mice', 'Mousees', 'Mousies'], correct: 1 },
  { id: 'gj-en-3', category: 'Gov Jobs', subject: 'English', q: 'Choose the correct sentence.', options: ['He go to school', 'He goes to school', 'He going to school', 'He gone to school'], correct: 1 },
  { id: 'gj-en-4', category: 'Gov Jobs', subject: 'English', q: 'Opposite of “Beautiful” is —', options: ['Pretty', 'Ugly', 'Smart', 'Bright'], correct: 1 },
  { id: 'gj-en-5', category: 'Gov Jobs', subject: 'English', q: 'Which is a noun?', options: ['Quickly', 'Run', 'Happiness', 'Blue'], correct: 2 },
  { id: 'gj-en-6', category: 'Gov Jobs', subject: 'English', q: '“I ___ a student.”', options: ['are', 'am', 'is', 'be'], correct: 1 },
  { id: 'gj-en-7', category: 'Gov Jobs', subject: 'English', q: 'Which punctuation ends a question?', options: ['.', '!', '?', ','], correct: 2 },
  { id: 'gj-en-8', category: 'Gov Jobs', subject: 'English', q: 'Choose the correct spelling.', options: ['Enviroment', 'Environment', 'Environmant', 'Envirenment'], correct: 1 },
  { id: 'gj-en-9', category: 'Gov Jobs', subject: 'English', q: 'Which one is a verb?', options: ['Table', 'Chair', 'Write', 'Book'], correct: 2 },
  { id: 'gj-en-10', category: 'Gov Jobs', subject: 'English', q: '“Honest” begins with —', options: ['a', 'an', 'the', 'no article'], correct: 1 },

  // --- GOV JOBS: BCS GK BD ---
  { id: 'gj-bd-1', category: 'Gov Jobs', subject: 'GK BD', q: 'What is the capital of Bangladesh?', options: ['Sylhet', 'Dhaka', 'Khulna', 'Barisal'], correct: 1 },
  { id: 'gj-bd-2', category: 'Gov Jobs', subject: 'GK BD', q: 'National flower of Bangladesh is —', options: ['Rose', 'Water Lily', 'Lotus', 'Sunflower'], correct: 1 },
  { id: 'gj-bd-3', category: 'Gov Jobs', subject: 'GK BD', q: 'Bangladesh became independent in —', options: ['১৯৫২', '১৯৬৬', '১৯৭১', '১৯৭৫'], correct: 2 },
  { id: 'gj-bd-4', category: 'Gov Jobs', subject: 'GK BD', q: 'Longest sea beach in the world is —', options: ['Kuakata', 'Cox’s Bazar', 'Patenga', 'Saint Martin'], correct: 1 },
  { id: 'gj-bd-5', category: 'Gov Jobs', subject: 'GK BD', q: 'National animal of Bangladesh is —', options: ['Tiger', 'Lion', 'Deer', 'Elephant'], correct: 0 },
  { id: 'gj-bd-6', category: 'Gov Jobs', subject: 'GK BD', q: 'Currency of Bangladesh is —', options: ['Rupee', 'Dollar', 'Taka', 'Yen'], correct: 2 },
  { id: 'gj-bd-7', category: 'Gov Jobs', subject: 'GK BD', q: 'Largest mangrove forest is —', options: ['Amazon', 'Sundarbans', 'Ratargul', 'Bhawal'], correct: 1 },
  { id: 'gj-bd-8', category: 'Gov Jobs', subject: 'GK BD', q: 'Father of the Nation of Bangladesh is —', options: ['Ziaur Rahman', 'Sheikh Mujibur Rahman', 'A.K. Fazlul Huq', 'Bhashani'], correct: 1 },
  { id: 'gj-bd-9', category: 'Gov Jobs', subject: 'GK BD', q: 'International Mother Language Day is observed on —', options: ['21 February', '26 March', '16 December', '14 April'], correct: 0 },
  { id: 'gj-bd-10', category: 'Gov Jobs', subject: 'GK BD', q: 'Bangladesh is located in —', options: ['Europe', 'Africa', 'South Asia', 'Middle East'], correct: 2 },

  // --- GOV JOBS: BCS GK INT ---
  { id: 'gj-int-1', category: 'Gov Jobs', subject: 'GK Int', q: 'Largest country in the world is —', options: ['USA', 'China', 'Russia', 'Canada'], correct: 2 },
  { id: 'gj-int-2', category: 'Gov Jobs', subject: 'GK Int', q: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], correct: 1 },
  { id: 'gj-int-3', category: 'Gov Jobs', subject: 'GK Int', q: 'United Nations was founded in —', options: ['1945', '1939', '1950', '1965'], correct: 0 },
  { id: 'gj-int-4', category: 'Gov Jobs', subject: 'GK Int', q: 'Currency of Japan is —', options: ['Dollar', 'Yuan', 'Yen', 'Won'], correct: 2 },
  { id: 'gj-int-5', category: 'Gov Jobs', subject: 'GK Int', q: 'Eiffel Tower is located in —', options: ['London', 'Rome', 'Paris', 'Madrid'], correct: 2 },
  { id: 'gj-int-6', category: 'Gov Jobs', subject: 'GK Int', q: 'Which ocean is the largest?', options: ['Atlantic', 'Indian', 'Pacific', 'Arctic'], correct: 2 },
  { id: 'gj-int-7', category: 'Gov Jobs', subject: 'GK Int', q: 'Who invented the telephone?', options: ['Edison', 'Newton', 'Alexander Graham Bell', 'Tesla'], correct: 2 },
  { id: 'gj-int-8', category: 'Gov Jobs', subject: 'GK Int', q: 'The Great Wall is in —', options: ['Japan', 'China', 'India', 'Korea'], correct: 1 },
  { id: 'gj-int-9', category: 'Gov Jobs', subject: 'GK Int', q: 'Which country hosted FIFA World Cup 2022?', options: ['Russia', 'Qatar', 'Brazil', 'France'], correct: 1 },
  { id: 'gj-int-10', category: 'Gov Jobs', subject: 'GK Int', q: 'Statue of Liberty is in —', options: ['Washington', 'New York', 'California', 'Texas'], correct: 1 },

  // --- GOV JOBS: BCS MATH ---
  { id: 'gj-ma-1', category: 'Gov Jobs', subject: 'Math', q: 'What is 15 + 17?', options: ['30', '31', '32', '33'], correct: 2 },
  { id: 'gj-ma-2', category: 'Gov Jobs', subject: 'Math', q: 'What is 9 × 7?', options: ['56', '63', '72', '49'], correct: 1 },
  { id: 'gj-ma-3', category: 'Gov Jobs', subject: 'Math', q: 'Solve: x + 8 = 15', options: ['5', '6', '7', '8'], correct: 2 },
  { id: 'gj-ma-4', category: 'Gov Jobs', subject: 'Math', q: 'What is the square of 12?', options: ['124', '142', '144', '154'], correct: 2 },
  { id: 'gj-ma-5', category: 'Gov Jobs', subject: 'Math', q: 'Half of 200 is —', options: ['50', '75', '100', '120'], correct: 2 },
  { id: 'gj-ma-6', category: 'Gov Jobs', subject: 'Math', q: 'What is 100 ÷ 4?', options: ['20', '25', '30', '35'], correct: 1 },
  { id: 'gj-ma-7', category: 'Gov Jobs', subject: 'Math', q: 'If y = 2x + 3 and x = 2, then y = ?', options: ['5', '6', '7', '8'], correct: 2 },
  { id: 'gj-ma-8', category: 'Gov Jobs', subject: 'Math', q: 'Value of 5² is —', options: ['10', '20', '25', '30'], correct: 2 },
  { id: 'gj-ma-9', category: 'Gov Jobs', subject: 'Math', q: 'What is the perimeter of a square with side 6?', options: ['12', '18', '24', '36'], correct: 2 },
  { id: 'gj-ma-10', category: 'Gov Jobs', subject: 'Math', q: 'What is 75% of 200?', options: ['100', '120', '150', '175'], correct: 2 },

  // --- GOV JOBS: BCS MENTAL ABILITY ---
  { id: 'gj-me-1', category: 'Gov Jobs', subject: 'Mental Ability', q: 'Find the next number: 2, 4, 8, 16, ?', options: ['24', '30', '32', '36'], correct: 2 },
  { id: 'gj-me-2', category: 'Gov Jobs', subject: 'Mental Ability', q: 'Odd one out:', options: ['Apple', 'Mango', 'Car', 'Banana'], correct: 2 },
  { id: 'gj-me-3', category: 'Gov Jobs', subject: 'Mental Ability', q: 'If CAT = 24, DOG = 26, then BAT = ?', options: ['21', '23', '25', '27'], correct: 1 },
  { id: 'gj-me-4', category: 'Gov Jobs', subject: 'Mental Ability', q: 'Which comes next? A, C, E, G, ?', options: ['H', 'I', 'J', 'K'], correct: 1 },
  { id: 'gj-me-5', category: 'Gov Jobs', subject: 'Mental Ability', q: 'Mirror image of LEFT is —', options: ['TFEL', 'LEFT', 'TFEK', 'LFET'], correct: 0 },
  { id: 'gj-me-6', category: 'Gov Jobs', subject: 'Mental Ability', q: 'Find the missing number: 5, 10, 20, 40, ?', options: ['60', '70', '80', '90'], correct: 2 },
  { id: 'gj-me-7', category: 'Gov Jobs', subject: 'Mental Ability', q: 'Which is different?', options: ['Triangle', 'Square', 'Circle', 'Mango'], correct: 3 },
  { id: 'gj-me-8', category: 'Gov Jobs', subject: 'Mental Ability', q: 'Complete: Sun : Day :: Moon : ?', options: ['Evening', 'Night', 'Morning', 'Noon'], correct: 1 },
  { id: 'gj-me-9', category: 'Gov Jobs', subject: 'Mental Ability', q: 'If 3 cats catch 3 mice in 3 minutes, 6 cats catch 6 mice in —', options: ['3 minutes', '6 minutes', '9 minutes', '12 minutes'], correct: 0 },
  { id: 'gj-me-10', category: 'Gov Jobs', subject: 'Mental Ability', q: 'Arrange smallest first: 5, 2, 8, 1, 9', options: ['1,2,5,8,9', '2,1,5,8,9', '9,8,5,2,1', '1,5,2,8,9'], correct: 0 },

  // --- GOV JOBS: BCS ICT ---
  { id: 'gj-ict-1', category: 'Gov Jobs', subject: 'ICT', q: 'CPU stands for —', options: ['Central Process Unit', 'Central Processing Unit', 'Computer Personal Unit', 'Central Power Unit'], correct: 1 },
  { id: 'gj-ict-2', category: 'Gov Jobs', subject: 'ICT', q: 'Which is an input device?', options: ['Monitor', 'Keyboard', 'Speaker', 'Printer'], correct: 1 },
  { id: 'gj-ict-3', category: 'Gov Jobs', subject: 'ICT', q: 'Brain of computer is —', options: ['RAM', 'CPU', 'Monitor', 'Mouse'], correct: 1 },
  { id: 'gj-ict-4', category: 'Gov Jobs', subject: 'ICT', q: 'WWW stands for —', options: ['World Wide Web', 'World Web Wide', 'Wide World Web', 'Web World Wide'], correct: 0 },
  { id: 'gj-ict-5', category: 'Gov Jobs', subject: 'ICT', q: 'Which one stores data permanently?', options: ['RAM', 'ROM', 'Cache', 'Register'], correct: 1 },
  { id: 'gj-ict-6', category: 'Gov Jobs', subject: 'ICT', q: 'Shortcut for copy is —', options: ['Ctrl + V', 'Ctrl + C', 'Ctrl + X', 'Ctrl + P'], correct: 1 },
  { id: 'gj-ict-7', category: 'Gov Jobs', subject: 'ICT', q: 'Which company developed Windows?', options: ['Apple', 'Google', 'Microsoft', 'IBM'], correct: 2 },
  { id: 'gj-ict-8', category: 'Gov Jobs', subject: 'ICT', q: 'Email is used for —', options: ['Cooking', 'Communication', 'Driving', 'Gaming'], correct: 1 },
  { id: 'gj-ict-9', category: 'Gov Jobs', subject: 'ICT', q: 'Which one is an operating system?', options: ['Windows', 'Chrome', 'Intel', 'Python'], correct: 0 },
  { id: 'gj-ict-10', category: 'Gov Jobs', subject: 'ICT', q: 'Full form of USB is —', options: ['Universal Serial Bus', 'Universal System Bus', 'Unique Serial Bus', 'User System Bus'], correct: 0 },

  // --- GOV JOBS: BCS ETHICS & GEOGRAPHY ---
  { id: 'gj-et-1', category: 'Gov Jobs', subject: 'Ethics & Geography', q: 'Largest continent is —', options: ['Europe', 'Africa', 'Asia', 'Australia'], correct: 2 },
  { id: 'gj-et-2', category: 'Gov Jobs', subject: 'Ethics & Geography', q: 'Which planet do we live on?', options: ['Mars', 'Earth', 'Venus', 'Jupiter'], correct: 1 },
  { id: 'gj-et-3', category: 'Gov Jobs', subject: 'Ethics & Geography', q: 'Honesty is a —', options: ['Weakness', 'Moral value', 'Bad habit', 'Talent'], correct: 1 },
  { id: 'gj-et-4', category: 'Gov Jobs', subject: 'Ethics & Geography', q: 'The Nile River is in —', options: ['Asia', 'Africa', 'Europe', 'America'], correct: 1 },
  { id: 'gj-et-5', category: 'Gov Jobs', subject: 'Ethics & Geography', q: 'Capital of France is —', options: ['Berlin', 'Madrid', 'Paris', 'Rome'], correct: 2 },
  { id: 'gj-et-6', category: 'Gov Jobs', subject: 'Ethics & Geography', q: 'A good citizen should —', options: ['Break laws', 'Help others', 'Fight always', 'Waste resources'], correct: 1 },
  { id: 'gj-et-7', category: 'Gov Jobs', subject: 'Ethics & Geography', q: 'Largest desert in the world is —', options: ['Sahara', 'Gobi', 'Kalahari', 'Arabian'], correct: 0 },
  { id: 'gj-et-8', category: 'Gov Jobs', subject: 'Ethics & Geography', q: 'Which direction does the sun rise?', options: ['West', 'North', 'East', 'South'], correct: 2 },
  { id: 'gj-et-9', category: 'Gov Jobs', subject: 'Ethics & Geography', q: 'Respecting elders is an example of —', options: ['Bad behavior', 'Ethics', 'Weakness', 'Fear'], correct: 1 },
  { id: 'gj-et-10', category: 'Gov Jobs', subject: 'Ethics & Geography', q: 'Which country has the largest population?', options: ['India', 'Canada', 'Russia', 'Australia'], correct: 0 },

  // ACADEMIC - BANGLA (Existing)
  { id: 'ac-bn-101', category: 'Academic', subject: 'Bangla', q: 'বাংলা সনেটের জনক কে?', options: ['রবীন্দ্রনাথ ঠাকুর', 'কাজী নজরুল ইসলাম', 'মাইকেল মধুসূদন দত্ত', 'জসীমউদ্দীন'], correct: 2 },
  // ACADEMIC - MATH (Existing)
  { id: 'ac-ma-101', category: 'Academic', subject: 'Mathematics', q: 'x + 5 = 12 হলে, x এর মান কত?', options: ['5', '7', '12', '17'], correct: 1 },
  // ADMISSION - MEDICAL (Existing)
  { id: 'ad-med-101', category: 'Admission', subject: 'Biology', q: 'মানবদেহের দীর্ঘতম অস্থির নাম কী?', options: ['হিউমারাস', 'ফিমার', 'টিবিয়া', 'ফিবুলা'], correct: 1 },
  // ADMISSION - ENGINEERING (Existing)
  { id: 'ad-eng-101', category: 'Admission', subject: 'Physics', q: 'বলের একক কোনটি?', options: ['জুল', 'ওয়াট', 'নিউটন', 'প্যাসকেল'], correct: 2 },
  // SKILLS - WEB DEV (Existing)
  { id: 'sk-wd-101', category: 'Skills', subject: 'Web Development', q: 'What does HTML stand for?', options: ['High Tech Multi Language', 'Hyper Text Markup Language', 'Hyper Tool Main Link', 'Hyper Transfer Mode Language'], correct: 1 },
  // SKILLS - IELTS (Existing)
  { id: 'sk-ielts-101', category: 'Skills', subject: 'IELTS Preparation', q: 'Which section of the IELTS exam tests reading?', options: ['Speaking', 'Listening', 'Reading', 'Writing'], correct: 2 }
];

export const getQuestionsForSelection = (category: string, subject?: string) => {
  let filtered = SAMPLE_QUESTIONS.filter(q => q.category === category);
  if (subject) {
    const subFiltered = filtered.filter(q => q.subject.toLowerCase().includes(subject.toLowerCase()));
    if (subFiltered.length > 0) filtered = subFiltered;
  }
  return filtered;
};
