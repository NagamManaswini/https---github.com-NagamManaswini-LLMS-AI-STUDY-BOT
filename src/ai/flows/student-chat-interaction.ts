'use server';
/**
 * @fileOverview A Genkit flow for a study-related AI chatbot that answers student questions.
 *
 * - studentChatInteraction - A function that handles student chat interactions.
 * - StudentChatInteractionInput - The input type for the studentChatInteraction function.
 * - StudentChatInteractionOutput - The return type for the studentChatInteraction function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StudentChatInteractionInputSchema = z
  .object({
    question: z.string().describe('The study-related question from the student.'),
  })
  .describe('Input for the student chat interaction, containing the student\'s question.');
export type StudentChatInteractionInput = z.infer<typeof StudentChatInteractionInputSchema>;

const StudentChatInteractionOutputSchema = z
  .object({
    answer: z.string().describe('The AI\'s direct answer to the student\'s question.'),
  })
  .describe('Output from the student chat interaction, containing the AI\'s answer.');
export type StudentChatInteractionOutput = z.infer<typeof StudentChatInteractionOutputSchema>;

export async function studentChatInteraction(
  input: StudentChatInteractionInput
): Promise<StudentChatInteractionOutput> {
  return studentChatInteractionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'studentChatInteractionPrompt',
  input: {schema: StudentChatInteractionInputSchema},
  output: {schema: StudentChatInteractionOutputSchema},
  prompt: `You are a helpful and knowledgeable study bot designed to assist students with their learning tasks. Your primary goal is to provide direct, accurate, and useful answers to study-related questions.

Student's Question: {{{question}}} `,
});

const studentChatInteractionFlow = ai.defineFlow(
  {
    name: 'studentChatInteractionFlow',
    inputSchema: StudentChatInteractionInputSchema,
    outputSchema: StudentChatInteractionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
