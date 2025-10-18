'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2 } from 'lucide-react';

const moodFormSchema = z.object({
  mood: z.string().min(1, 'Please select a mood.'),
});

const personalizedFormSchema = z.object({
  backgroundStory: z.string().min(10, 'Please tell us a bit more.'),
  maxBudget: z.coerce.number().min(0, 'Budget must be a positive number.'),
  previousBook: z.string().min(2, 'Please enter a book title.'),
});

type RecommendationFormsProps = {
  onMoodSubmit: (data: FormData) => void;
  onPersonalizedSubmit: (data: FormData) => void;
  isMoodLoading: boolean;
  isPersonalizedLoading: boolean;
};

export function RecommendationForms({ onMoodSubmit, onPersonalizedSubmit, isMoodLoading, isPersonalizedLoading }: RecommendationFormsProps) {
  const moodForm = useForm<z.infer<typeof moodFormSchema>>({
    resolver: zodResolver(moodFormSchema),
    defaultValues: { mood: '' },
  });

  const personalizedForm = useForm<z.infer<typeof personalizedFormSchema>>({
    resolver: zodResolver(personalizedFormSchema),
    defaultValues: {
      backgroundStory: '',
      maxBudget: 25,
      previousBook: '',
    },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Find Your Next Read</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="mood">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="mood">By Mood</TabsTrigger>
            <TabsTrigger value="personalized">Personalized</TabsTrigger>
          </TabsList>
          
          <TabsContent value="mood">
            <Form {...moodForm}>
              <form action={onMoodSubmit} className="space-y-6 pt-4">
                <FormField
                  control={moodForm.control}
                  name="mood"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>How are you feeling today?</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a mood" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="adventurous">Adventurous</SelectItem>
                          <SelectItem value="cozy">Cozy</SelectItem>
                          <SelectItem value="reflective">Reflective</SelectItem>
                          <SelectItem value="happy">Happy</SelectItem>
                          <SelectItem value="mysterious">Mysterious</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isMoodLoading} className="w-full bg-accent hover:bg-accent/90">
                  {isMoodLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Get Mood-Based Books
                </Button>
              </form>
            </Form>
          </TabsContent>
          
          <TabsContent value="personalized">
            <Form {...personalizedForm}>
              <form action={onPersonalizedSubmit} className="space-y-4 pt-4">
                <FormField
                  control={personalizedForm.control}
                  name="backgroundStory"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your background story</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Tell us about yourself, your day, or what's on your mind..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={personalizedForm.control}
                  name="previousBook"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>A book you previously enjoyed</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., The Great Gatsby" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={personalizedForm.control}
                  name="maxBudget"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Maximum Budget ($)</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isPersonalizedLoading} className="w-full bg-accent hover:bg-accent/90">
                  {isPersonalizedLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Get Personalized Books
                </Button>
              </form>
            </Form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
