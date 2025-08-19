// 'use server';
/**
 * @fileOverview This file defines a Genkit flow to personalize the user's journey through the spiritual map based on their choices.
 *
 * - personalizeJourney - A function that personalizes the user journey.
 * - PersonalizeJourneyInput - The input type for the personalizeJourney function.
 * - PersonalizedJourneyOutput - The return type for the personalizeJourney function.
 */

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeJourneyInputSchema = z.object({
  userChoices: z
    .array(z.string())
    .describe("The user's choices made during their journey through the spiritual map."),
  currentContent: z
    .string()
    .describe('The content currently being displayed to the user.'),
});

export type PersonalizeJourneyInput = z.infer<typeof PersonalizeJourneyInputSchema>;

const PersonalizedJourneyOutputSchema = z.object({
  personalizedContent: z
    .string()
    .describe('Personalized content (audio, texts, ebooks) tailored to the user.'),
});

export type PersonalizedJourneyOutput = z.infer<typeof PersonalizedJourneyOutputSchema>;

export async function personalizeJourney(input: PersonalizeJourneyInput): Promise<PersonalizedJourneyOutput> {
  return personalizeJourneyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeJourneyPrompt',
  input: {schema: PersonalizeJourneyInputSchema},
  output: {schema: PersonalizedJourneyOutputSchema},
  prompt: `You are an AI assistant designed to personalize a user's spiritual journey based on their choices.  The user has made the following choices: {{{userChoices}}}. The current content being displayed is: {{{currentContent}}}. Based on this information, provide personalized content (audio, texts, ebooks) that is tailored to their progress and interests. Return the personalized content. Make sure that the content is returned in pt/br.`,
});

const personalizeJourneyFlow = ai.defineFlow(
  {
    name: 'personalizeJourneyFlow',
    inputSchema: PersonalizeJourneyInputSchema,
    outputSchema: PersonalizedJourneyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
