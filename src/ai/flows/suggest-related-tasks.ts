'use server';

/**
 * @fileOverview Provides AI-powered suggestions for related tasks based on keywords in current tasks.
 *
 * - suggestRelatedTasks - A function that suggests related tasks based on given keywords.
 * - SuggestRelatedTasksInput - The input type for the suggestRelatedTasks function.
 * - SuggestRelatedTasksOutput - The return type for the suggestRelatedTasks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelatedTasksInputSchema = z.object({
  taskKeywords: z
    .string()
    .describe('Keywords extracted from the current task description.'),
});
export type SuggestRelatedTasksInput = z.infer<typeof SuggestRelatedTasksInputSchema>;

const SuggestRelatedTasksOutputSchema = z.object({
  suggestedTasks: z
    .array(z.string())
    .describe('A list of tasks suggested by the AI.'),
});
export type SuggestRelatedTasksOutput = z.infer<typeof SuggestRelatedTasksOutputSchema>;

export async function suggestRelatedTasks(input: SuggestRelatedTasksInput): Promise<SuggestRelatedTasksOutput> {
  return suggestRelatedTasksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRelatedTasksPrompt',
  input: {schema: SuggestRelatedTasksInputSchema},
  output: {schema: SuggestRelatedTasksOutputSchema},
  prompt: `Based on the following keywords: {{{taskKeywords}}}, suggest a list of related tasks to help the user organize their day. Return a list of suggested tasks.`,
});

const suggestRelatedTasksFlow = ai.defineFlow(
  {
    name: 'suggestRelatedTasksFlow',
    inputSchema: SuggestRelatedTasksInputSchema,
    outputSchema: SuggestRelatedTasksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
