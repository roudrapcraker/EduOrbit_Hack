'use server';
/**
 * @fileOverview An AI-powered exam engine that analyzes student performance,
 * generates personalized practice questions, and provides a real-time readiness score.
 *
 * - studentAdaptivePractice - A function that orchestrates the adaptive practice process.
 * - StudentAdaptivePracticeInput - The input type for the studentAdaptivePractice function.
 * - StudentAdaptivePracticeOutput - The return type for the studentAdaptivePractice function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PastPerformanceEntrySchema = z.object({
  examId: z.string().describe('Unique identifier for the past exam.'),
  subject: z.string().describe('Subject of the past exam (e.g., "Mathematics").'),
  chapter: z.string().describe('Chapter covered in the past exam (e.g., "Algebra").'),
  score: z.number().describe('Student\'s score on the past exam.'),
  totalQuestions: z.number().describe('Total number of questions in the past exam.'),
  incorrectTopics: z.array(z.string()).describe('List of topics where the student answered incorrectly.'),
  difficultyLevel: z.enum(['Easy', 'Medium', 'Hard']).describe('Difficulty level of the past exam.'),
});

const QuestionOutputSchema = z.object({
  questionText: z.string().describe('The text of the generated question.'),
  options: z.array(z.string()).optional().describe('An array of options for MCQ questions.'),
  correctAnswer: z.string().describe('The correct answer or a detailed explanation for written questions.'),
  topic: z.string().describe('The topic or concept covered by this question.'),
  difficulty: z.enum(['Easy', 'Medium', 'Hard']).describe('The estimated difficulty of the question.'),
  type: z.enum(['MCQ', 'Written']).describe('The type of the generated question.'),
});

const StudentAdaptivePracticeInputSchema = z.object({
  studentId: z.string().describe('Unique identifier for the student.'),
  pastPerformanceData: z.array(PastPerformanceEntrySchema).describe('Historical performance data of the student.').default([]),
  currentSubject: z.string().describe('The subject the student is currently focusing on.'),
  currentChapter: z.string().describe('The chapter within the current subject the student is focusing on.'),
  examType: z.enum(['MCQ', 'Written']).describe('The type of questions to generate.'),
  numberOfQuestions: z.number().int().min(1).max(20).describe('The number of practice questions to generate.'),
});
export type StudentAdaptivePracticeInput = z.infer<typeof StudentAdaptivePracticeInputSchema>;

const StudentAdaptivePracticeOutputSchema = z.object({
  readinessScore: z.number().min(0).max(100).describe('A real-time score (0-100) indicating the student\'s readiness.'),
  weakAreas: z.array(z.string()).describe('A list of topics/concepts the student needs to improve on.'),
  recommendations: z.string().describe('Textual recommendations for further study based on performance.'),
  generatedQuestions: z.array(QuestionOutputSchema).describe('An array of personalized practice questions.'),
});
export type StudentAdaptivePracticeOutput = z.infer<typeof StudentAdaptivePracticeOutputSchema>;

export async function studentAdaptivePractice(input: StudentAdaptivePracticeInput): Promise<StudentAdaptivePracticeOutput> {
  return studentAdaptivePracticeFlow(input);
}

const adaptivePracticePrompt = ai.definePrompt({
  name: 'adaptivePracticePrompt',
  input: { schema: StudentAdaptivePracticeInputSchema },
  output: { schema: StudentAdaptivePracticeOutputSchema },
  prompt: `You are an AI-powered exam preparation engine designed to help students improve their performance by generating personalized practice materials and real-time readiness scores.

Here is the student's past performance data:
{{#if pastPerformanceData}}
  {{#each pastPerformanceData}}
    Exam ID: {{examId}}
    Subject: {{subject}}
    Chapter: {{chapter}}
    Score: {{score}}/{{totalQuestions}}
    Incorrect Topics: {{#each incorrectTopics}}- {{this}}
    {{/each}}
    Difficulty: {{difficultyLevel}}
    ---
  {{/each}}
{{else}}
  No past performance data available for analysis. The student is starting fresh.
{{/if}}

The student is currently focusing on the following:
Subject: {{{currentSubject}}}
Chapter: {{{currentChapter}}}
Exam Type: {{{examType}}}

Based on the provided past performance data, analyze the student's strengths and weaknesses. If no past data is available, assume a baseline performance and generate foundational questions for the current topic.

Then, perform the following tasks:
1.  **Identify Weak Areas**: List specific topics or concepts where the student consistently performs poorly, especially within the context of the current subject ('{{{currentSubject}}}') and chapter ('{{{currentChapter}}}'). If no weak areas are evident, suggest general areas for mastery.
2.  **Generate Readiness Score**: Calculate a real-time readiness score (0-100) based on their overall performance and progress, heavily weighting performance in the current subject/chapter. If no past data, assume a starting score of 50.
3.  **Provide Recommendations**: Offer concrete study recommendations to improve in the identified weak areas. If no specific weak areas, provide general advice for mastering the current topic.
4.  **Generate Practice Questions**: Create {{numberOfQuestions}} practice questions. Focus these questions on the identified weak areas within the '{{{currentSubject}}}' subject and '{{{currentChapter}}}' chapter, and ensure they are of '{{{examType}}}' type. If no specific weak areas are identified, generate questions that cover a broad range of topics within the current chapter.

When generating questions:
- For MCQ examType, provide the questionText, an array of options (e.g., A, B, C, D), and the correctAnswer.
- For Written examType, provide the questionText and a detailed expected correctAnswer/explanation.

Output the results in a structured JSON format that strictly matches the provided schema. Ensure all fields in the schema are present in your output.`,
});

const studentAdaptivePracticeFlow = ai.defineFlow(
  {
    name: 'studentAdaptivePracticeFlow',
    inputSchema: StudentAdaptivePracticeInputSchema,
    outputSchema: StudentAdaptivePracticeOutputSchema,
  },
  async (input) => {
    const { output } = await adaptivePracticePrompt(input);
    if (!output) {
      throw new Error('Failed to generate adaptive practice output.');
    }
    return output;
  }
);
