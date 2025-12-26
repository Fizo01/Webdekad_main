'use server';
/**
 * @fileOverview Rewrites a user's bio in multiple languages using the AI Networking Guide.
 *
 * - rewriteBioInMultipleLanguages - A function that rewrites the bio in multiple languages.
 * - RewriteBioInMultipleLanguagesInput - The input type for the rewriteBioInMultipleLanguages function.
 * - RewriteBioInMultipleLanguagesOutput - The return type for the rewriteBioInMultipleLanguages function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RewriteBioInMultipleLanguagesInputSchema = z.object({
  bio: z.string().describe('The user bio to rewrite.'),
  languages: z
    .array(z.string())
    .describe('The languages to rewrite the bio in.'),
});

export type RewriteBioInMultipleLanguagesInput = z.infer<
  typeof RewriteBioInMultipleLanguagesInputSchema
>;

const RewriteBioInMultipleLanguagesOutputSchema = z.record(
  z.string(),
  z.string()
);

export type RewriteBioInMultipleLanguagesOutput = z.infer<
  typeof RewriteBioInMultipleLanguagesOutputSchema
>;

export async function rewriteBioInMultipleLanguages(
  input: RewriteBioInMultipleLanguagesInput
): Promise<RewriteBioInMultipleLanguagesOutput> {
  return rewriteBioInMultipleLanguagesFlow(input);
}

const rewriteBioInMultipleLanguagesPrompt = ai.definePrompt({
  name: 'rewriteBioInMultipleLanguagesPrompt',
  input: {schema: RewriteBioInMultipleLanguagesInputSchema},
  output: {schema: RewriteBioInMultipleLanguagesOutputSchema},
  prompt: `You are a friendly AI Networking Guide. You will rewrite the given bio in the following languages:

{{#each languages}}
 - {{this}}
{{/each}}

Make sure to maintain the user's tone and intent.

Original bio: {{{bio}}}

Output a JSON object where the keys are the languages and the values are the translated bios. Ensure the JSON is valid and parseable.
`,
});

const rewriteBioInMultipleLanguagesFlow = ai.defineFlow(
  {
    name: 'rewriteBioInMultipleLanguagesFlow',
    inputSchema: RewriteBioInMultipleLanguagesInputSchema,
    outputSchema: RewriteBioInMultipleLanguagesOutputSchema,
  },
  async input => {
    const {output} = await rewriteBioInMultipleLanguagesPrompt(input);
    return output!;
  }
);
