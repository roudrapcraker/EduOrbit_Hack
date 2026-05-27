'use server';
/**
 * @fileOverview An AI flow that generates concise study notes, summaries, and key terms for any educational topic.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const NoteGeneratorInputSchema = z.object({
  topic: z.string().describe('The topic or chapter title to generate notes for.'),
  subject: z.string().optional().describe('The subject area (e.g., Biology, History).'),
  language: z.enum(['en', 'bn']).default('en').describe('The language for the generated notes.'),
});

const NoteGeneratorOutputSchema = z.object({
  title: z.string().describe('A formal title for the study notes.'),
  summary: z.string().describe('A high-level summary of the topic.'),
  keyPoints: z.array(z.string()).describe('A list of detailed bullet points covering the core concepts.'),
  keyTerms: z.array(z.object({
    term: z.string(),
    definition: z.string(),
  })).describe('A list of important technical terms and their definitions.'),
});

export type NoteGeneratorInput = z.infer<typeof NoteGeneratorInputSchema>;
export type NoteGeneratorOutput = z.infer<typeof NoteGeneratorOutputSchema>;

export async function generateStudyNotes(input: NoteGeneratorInput): Promise<NoteGeneratorOutput> {
  return noteGeneratorFlow(input);
}

const noteGeneratorPrompt = ai.definePrompt({
  name: 'noteGeneratorPrompt',
  input: { schema: NoteGeneratorInputSchema },
  output: { schema: NoteGeneratorOutputSchema },
  prompt: `You are an expert academic tutor. Generate comprehensive and easy-to-understand study notes for the following topic.

Topic: {{{topic}}}
{{#if subject}}Subject: {{{subject}}}{{/if}}
Language: {{{language}}}

Instructions:
1. Provide a clear and descriptive title.
2. Write a 2-3 sentence summary that explains what this topic is about at a high level.
3. Generate at least 5-8 detailed bullet points (key points) that cover the most important facts, concepts, and theories.
4. List 5 important technical terms related to this topic and provide a one-sentence definition for each.

IMPORTANT: Generate the response entirely in the requested language ({{{language}}}). If language is 'bn', all output text MUST be in Bangla.`,
});

const noteGeneratorFlow = ai.defineFlow(
  {
    name: 'noteGeneratorFlow',
    inputSchema: NoteGeneratorInputSchema,
    outputSchema: NoteGeneratorOutputSchema,
  },
  async (input) => {
    const { output } = await noteGeneratorPrompt(input);
    if (!output) {
      throw new Error('Failed to generate study notes.');
    }
    return output;
  }
);
