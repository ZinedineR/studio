'use server';

import { moodBasedBookRecommendations } from '@/ai/flows/mood-based-book-recommendations';
import { personalizedBookRecommendations } from '@/ai/flows/personalized-book-recommendations';
import { z } from 'zod';

const moodSchema = z.object({
  mood: z.string().min(1, 'Mood is required.'),
});

const personalizedSchema = z.object({
  backgroundStory: z.string().min(10, 'Background story must be at least 10 characters.'),
  maxBudget: z.coerce.number().min(0, 'Budget cannot be negative.'),
  previousBook: z.string().min(2, 'Previous book title must be at least 2 characters.'),
});

export async function getMoodRecommendations(formData: FormData) {
  const rawFormData = {
    mood: formData.get('mood'),
  };

  const validatedFields = moodSchema.safeParse(rawFormData);

  if (!validatedFields.success) {
    console.error('Mood validation failed:', validatedFields.error.flatten().fieldErrors);
    return null;
  }
  
  try {
    const result = await moodBasedBookRecommendations(validatedFields.data);
    return result;
  } catch (error) {
    console.error('Error getting mood recommendations:', error);
    return null;
  }
}

export async function getPersonalizedRecommendations(formData: FormData) {
  const rawFormData = {
    backgroundStory: formData.get('backgroundStory'),
    maxBudget: formData.get('maxBudget'),
    previousBook: formData.get('previousBook'),
  };

  const validatedFields = personalizedSchema.safeParse(rawFormData);
  
  if (!validatedFields.success) {
    console.error('Personalized validation failed:', validatedFields.error.flatten().fieldErrors);
    return null;
  }
  
  try {
    const result = await personalizedBookRecommendations(validatedFields.data);
    return result;
  } catch (error) {
    console.error('Error getting personalized recommendations:', error);
    return null;
  }
}
