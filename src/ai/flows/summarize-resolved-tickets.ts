// Summarize resolved tickets using AI to extract key points from descriptions and feedback.

'use server';

/**
 * @fileOverview Summarizes key points from resolved complaint descriptions and feedback using AI.
 *
 * - summarizeResolvedTickets - A function that summarizes resolved tickets.
 * - SummarizeResolvedTicketsInput - The input type for the summarizeResolvedTickets function.
 * - SummarizeResolvedTicketsOutput - The return type for the summarizeResolvedTickets function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeResolvedTicketsInputSchema = z.object({
  complaintDescription: z.string().describe('The description of the complaint.'),
  feedback: z.string().describe('The feedback provided by the villager after the issue was resolved.'),
});
export type SummarizeResolvedTicketsInput = z.infer<typeof SummarizeResolvedTicketsInputSchema>;

const SummarizeResolvedTicketsOutputSchema = z.object({
  summary: z.string().describe('A summary of the key points from the complaint description and feedback.'),
});
export type SummarizeResolvedTicketsOutput = z.infer<typeof SummarizeResolvedTicketsOutputSchema>;

export async function summarizeResolvedTickets(input: SummarizeResolvedTicketsInput): Promise<SummarizeResolvedTicketsOutput> {
  return summarizeResolvedTicketsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeResolvedTicketsPrompt',
  input: {schema: SummarizeResolvedTicketsInputSchema},
  output: {schema: SummarizeResolvedTicketsOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing resolved complaints and feedback from villagers.\n\n  Please provide a concise summary of the key points from the following complaint description and villager feedback.\n\n  Complaint Description: {{{complaintDescription}}}\n  Villager Feedback: {{{feedback}}}\n\n  Summary: `,
});

const summarizeResolvedTicketsFlow = ai.defineFlow(
  {
    name: 'summarizeResolvedTicketsFlow',
    inputSchema: SummarizeResolvedTicketsInputSchema,
    outputSchema: SummarizeResolvedTicketsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
