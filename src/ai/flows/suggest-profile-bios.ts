 'use server';

/**
 * @fileOverview Provides AI-suggested profile bios based on industry and role.
 *
 * - suggestProfileBios - Generates profile bio suggestions.
 * - SuggestProfileBiosInput - Input type for the function.
 * - SuggestProfileBiosOutput - Output type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProfileBiosInputSchema = z.object({
  industry: z.string().describe('The user\u0027s industry.'),
  role: z.string().describe('The user\u0027s job title or role.'),
});
export type SuggestProfileBiosInput = z.infer<typeof SuggestProfileBiosInputSchema>;

const SuggestProfileBiosOutputSchema = z.object({
  bios: z.array(z.string()).describe('An array of suggested bio texts.'),
});
export type SuggestProfileBiosOutput = z.infer<typeof SuggestProfileBiosOutputSchema>;

export async function suggestProfileBios(input: SuggestProfileBiosInput): Promise<SuggestProfileBiosOutput> {
  return suggestProfileBiosFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestProfileBiosPrompt',
  input: {schema: SuggestProfileBiosInputSchema},
  output: {schema: SuggestProfileBiosOutputSchema},
  prompt: `You are a networking expert. Generate three options for a user\u0027s profile bio based on their industry and role.

Industry: {{{industry}}}
Role: {{{role}}}

Return the bios in an array. Be concise and professional. `,
});

const suggestProfileBiosFlow = ai.defineFlow(
  {
    name: 'suggestProfileBiosFlow',
    inputSchema: SuggestProfileBiosInputSchema,
    outputSchema: SuggestProfileBiosOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
