'use server';
/**
 * @fileOverview This file defines a Genkit flow for analyzing user data to determine if an emergency alert is genuine using GenAI.
 *
 * - analyzeEmergency - A function that handles the emergency analysis process.
 * - AnalyzeEmergencyInput - The input type for the analyzeEmergency function.
 * - AnalyzeEmergencyOutput - The return type for the analyzeEmergency function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeEmergencyInputSchema = z.object({
  sensorData: z.string().describe('Data from phone sensors like accelerometer, gyroscope, etc.'),
  communicationPatterns: z.string().describe('Recent call and message patterns.'),
  userReport: z.string().optional().describe('Optional user-provided description of the situation.'),
});
export type AnalyzeEmergencyInput = z.infer<typeof AnalyzeEmergencyInputSchema>;

const AnalyzeEmergencyOutputSchema = z.object({
  isGenuineEmergency: z.boolean().describe('Whether the GenAI analysis indicates a genuine emergency.'),
  reason: z.string().describe('The reasoning behind the emergency determination.'),
});
export type AnalyzeEmergencyOutput = z.infer<typeof AnalyzeEmergencyOutputSchema>;

export async function analyzeEmergency(input: AnalyzeEmergencyInput): Promise<AnalyzeEmergencyOutput> {
  return analyzeEmergencyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeEmergencyPrompt',
  input: {schema: AnalyzeEmergencyInputSchema},
  output: {schema: AnalyzeEmergencyOutputSchema},
  prompt: `You are an AI assistant tasked with analyzing user data to determine if an emergency alert is genuine.

  Analyze the following data:

  Sensor Data: {{{sensorData}}}
  Communication Patterns: {{{communicationPatterns}}}
  User Report: {{{userReport}}}

  Based on this data, determine if the user is likely in a genuine emergency situation.
  Explain your reasoning and set the isGenuineEmergency field accordingly.
  Respond in a structured format.
  `,
});

const analyzeEmergencyFlow = ai.defineFlow(
  {
    name: 'analyzeEmergencyFlow',
    inputSchema: AnalyzeEmergencyInputSchema,
    outputSchema: AnalyzeEmergencyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
