'use server';

/**
 * @fileOverview Generates personalized follow-up messages for new connections based on user notes.
 *
 * - generateFollowUpMessage - A function that generates a follow-up message.
 * - GenerateFollowUpMessageInput - The input type for the generateFollowUpMessage function.
 * - GenerateFollowUpMessageOutput - The return type for the generateFollowUpMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFollowUpMessageInputSchema = z.object({
  connectionName: z.string().describe('The name of the new connection.'),
  interactionNotes: z
    .string()
    .describe(
      'Notes taken during the interaction with the new connection. Include key discussion points and any agreed-upon follow-up actions.'
    ),
  userPersona: z.string().describe('The user persona (e.g., professional, student).'),
});
export type GenerateFollowUpMessageInput = z.infer<typeof GenerateFollowUpMessageInputSchema>;

const GenerateFollowUpMessageOutputSchema = z.object({
  followUpMessage: z
    .string()
    .describe('A personalized follow-up message to send to the new connection.'),
});
export type GenerateFollowUpMessageOutput = z.infer<typeof GenerateFollowUpMessageOutputSchema>;

export async function generateFollowUpMessage(
  input: GenerateFollowUpMessageInput
): Promise<GenerateFollowUpMessageOutput> {
  return generateFollowUpMessageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFollowUpMessagePrompt',
  input: {schema: GenerateFollowUpMessageInputSchema},
  output: {schema: GenerateFollowUpMessageOutputSchema},
  prompt: `You are a friendly and helpful AI Networking Guide. Your goal is to help users maintain and
strengthen their network by generating personalized follow-up messages.

Given the following information about a new connection and the interaction with them, generate a concise
follow-up message that the user can send. The message should be friendly, professional, and tailored to
the specific interaction. The message should be no more than 2-3 sentences.

Connection Name: {{{connectionName}}}
Interaction Notes: {{{interactionNotes}}}
User Persona: {{{userPersona}}}

Follow-up Message:`,
});

const generateFollowUpMessageFlow = ai.defineFlow(
  {
    name: 'generateFollowUpMessageFlow',
    inputSchema: GenerateFollowUpMessageInputSchema,
    outputSchema: GenerateFollowUpMessageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
