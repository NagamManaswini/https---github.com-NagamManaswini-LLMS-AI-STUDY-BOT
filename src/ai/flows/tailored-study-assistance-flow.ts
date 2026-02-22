'use server';
/**
 * @fileOverview This file implements a Genkit flow for providing tailored study assistance.
 * It accepts a student's question and returns a study-specific and contextually relevant explanation.
 *
 * - tailoredStudyAssistance - A function that handles the study assistance process.
 * - TailoredStudyAssistanceInput - The input type for the tailoredStudyAssistance function.
 * - TailoredStudyAssistanceOutput - The return type for the tailoredStudyAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TailoredStudyAssistanceInputSchema = z.object({
  question: z.string().describe('The student\'s question related to a study topic.'),
});
export type TailoredStudyAssistanceInput = z.infer<typeof TailoredStudyAssistanceInputSchema>;

const TailoredStudyAssistanceOutputSchema = z.object({
  explanation: z.string().describe('A study-specific and contextually relevant explanation for the student\'s question.'),
});
export type TailoredStudyAssistanceOutput = z.infer<typeof TailoredStudyAssistanceOutputSchema>;

export async function tailoredStudyAssistance(input: TailoredStudyAssistanceInput): Promise<TailoredStudyAssistanceOutput> {
  return tailoredStudyAssistanceFlow(input);
}

const tailoredStudyAssistancePrompt = ai.definePrompt({
  name: 'tailoredStudyAssistancePrompt',
  input: {schema: TailoredStudyAssistanceInputSchema},
  output: {schema: TailoredStudyAssistanceOutputSchema},
  prompt: `You are an AI study assistant designed to provide clear, concise, and contextually relevant explanations for students' questions. Focus on educational content and provide accurate information to help the user understand the topic better.

Student's question: {{{question}}}`,
});

const tailoredStudyAssistanceFlow = ai.defineFlow(
  {
    name: 'tailoredStudyAssistanceFlow',
    inputSchema: TailoredStudyAssistanceInputSchema,
    outputSchema: TailoredStudyAssistanceOutputSchema,
  },
  async input => {
    const {output} = await tailoredStudyAssistancePrompt(input);
    return output!;
  }
);
