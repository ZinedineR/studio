'use server';
/**
 * @fileOverview Flow for generating personalized book recommendations based on user input.
 *
 * - personalizedBookRecommendations - A function that generates book recommendations.
 * - PersonalizedBookRecommendationsInput - The input type for the personalizedBookRecommendations function.
 * - PersonalizedBookRecommendationsOutput - The return type for the personalizedBookRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedBookRecommendationsInputSchema = z.object({
  backgroundStory: z.string().describe('The user\u2019s background story.'),
  maxBudget: z.number().describe('The user\u2019s maximum budget for a book.'),
  previousBook: z.string().describe('A book the user previously enjoyed.'),
});
export type PersonalizedBookRecommendationsInput = z.infer<typeof PersonalizedBookRecommendationsInputSchema>;

const PersonalizedBookRecommendationsOutputSchema = z.object({
  recommendations: z.array(z.string()).describe('A list of personalized book recommendations.'),
});
export type PersonalizedBookRecommendationsOutput = z.infer<typeof PersonalizedBookRecommendationsOutputSchema>;

export async function personalizedBookRecommendations(
  input: PersonalizedBookRecommendationsInput
): Promise<PersonalizedBookRecommendationsOutput> {
  return personalizedBookRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedBookRecommendationsPrompt',
  input: {schema: PersonalizedBookRecommendationsInputSchema},
  output: {schema: PersonalizedBookRecommendationsOutputSchema},
  prompt: `You are a book recommendation expert. Based on the user's background story, maximum budget, and a book they previously enjoyed, provide a list of personalized book recommendations.

Background Story: {{{backgroundStory}}}
Maximum Budget: {{{maxBudget}}}
Previous Book: {{{previousBook}}}

Recommendations:`, //Use triple curly braces for backgroundStory and previousBook to avoid escaping issues
});

const personalizedBookRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedBookRecommendationsFlow',
    inputSchema: PersonalizedBookRecommendationsInputSchema,
    outputSchema: PersonalizedBookRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
