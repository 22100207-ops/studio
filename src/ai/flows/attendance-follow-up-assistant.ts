'use server';
/**
 * @fileOverview An AI assistant that suggests context-aware follow-up messages or actions
 * based on an individual's attendance status.
 *
 * - attendanceFollowUpAssistant - A function that handles the follow-up suggestion process.
 * - AttendanceFollowUpAssistantInput - The input type for the attendanceFollowUpAssistant function.
 * - AttendanceFollowUpAssistantOutput - The return type for the attendanceFollowUpAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AttendanceFollowUpAssistantInputSchema = z.object({
  personName: z.string().describe("The name of the person whose attendance is being tracked."),
  attendanceStatus: z.enum(['Present', 'Late', 'Absent']).describe("The current attendance status of the person ('Present', 'Late', or 'Absent')."),
});
export type AttendanceFollowUpAssistantInput = z.infer<typeof AttendanceFollowUpAssistantInputSchema>;

const AttendanceFollowUpAssistantOutputSchema = z.object({
  suggestion: z.string().describe("A context-aware suggestion for a follow-up message or action."),
});
export type AttendanceFollowUpAssistantOutput = z.infer<typeof AttendanceFollowUpAssistantOutputSchema>;

export async function attendanceFollowUpAssistant(input: AttendanceFollowUpAssistantInput): Promise<AttendanceFollowUpAssistantOutput> {
  return attendanceFollowUpAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'attendanceFollowUpPrompt',
  input: {schema: AttendanceFollowUpAssistantInputSchema},
  output: {schema: AttendanceFollowUpAssistantOutputSchema},
  prompt: `You are an expert manager/teacher assistant. Your task is to provide a concise, context-aware suggestion for a follow-up message or action for an individual based on their attendance status.

Consider the following information:
Person's Name: {{{personName}}}
Attendance Status: {{{attendanceStatus}}}

If the person is 'Present', suggest a positive reinforcement or a check-in. For 'Late', suggest a gentle reminder or inquiry about the reason. For 'Absent', suggest an immediate outreach or a plan for catching up.

Provide only the suggestion, without any conversational filler.`,
});

const attendanceFollowUpAssistantFlow = ai.defineFlow(
  {
    name: 'attendanceFollowUpAssistantFlow',
    inputSchema: AttendanceFollowUpAssistantInputSchema,
    outputSchema: AttendanceFollowUpAssistantOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
