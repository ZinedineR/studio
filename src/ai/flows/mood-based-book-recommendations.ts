'use server';

/**
 * @fileOverview This file defines a Genkit flow for recommending books based on the user's mood.
 *
 * The flow takes a mood as input and returns a list of book recommendations.
 * - moodBasedBookRecommendations - A function that takes a mood and returns book recommendations.
 * - MoodBasedBookRecommendationsInput - The input type for the moodBasedBookRecommendations function.
 * - MoodBasedBookRecommendationsOutput - The return type for the moodBasedBookRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MoodBasedBookRecommendationsInputSchema = z.object({
  mood: z.string().describe('The current mood of the user.'),
});
export type MoodBasedBookRecommendationsInput = z.infer<typeof MoodBasedBookRecommendationsInputSchema>;

const MoodBasedBookRecommendationsOutputSchema = z.object({
  recommendations: z
    .array(z.string())
    .describe('A list of book recommendations based on the user\'s mood.'),
});
export type MoodBasedBookRecommendationsOutput = z.infer<typeof MoodBasedBookRecommendationsOutputSchema>;

export async function moodBasedBookRecommendations(
  input: MoodBasedBookRecommendationsInput
): Promise<MoodBasedBookRecommendationsOutput> {
  return moodBasedBookRecommendationsFlow(input);
}

const moodBasedBookRecommendationsPrompt = ai.definePrompt({
  name: 'moodBasedBookRecommendationsPrompt',
  input: {schema: MoodBasedBookRecommendationsInputSchema},
  output: {schema: MoodBasedBookRecommendationsOutputSchema},
  prompt: `Based on the user's current mood: {{{mood}}}, recommend a list of books that would be suitable for them to read. Return only a list of book titles.`,
});

const moodBasedBookRecommendationsFlow = ai.defineFlow(
  {
    name: 'moodBasedBookRecommendationsFlow',
    inputSchema: MoodBasedBookRecommendationsInputSchema,
    outputSchema: MoodBasedBookRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await moodBasedBookRecommendationsPrompt(input);
    return output!;
  }
);
