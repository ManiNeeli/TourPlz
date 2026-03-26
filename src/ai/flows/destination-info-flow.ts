'use server';
/**
 * @fileOverview A flow to get detailed information about a travel destination.
 *
 * - getDestinationInfo - A function that fetches details for a given destination name.
 * - DestinationInfoInput - The input type for the getDestinationInfo function.
 * - DestinationInfoOutput - The return type for the getDestinationInfo function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const DestinationInfoInputSchema = z.object({
  name: z
    .string()
    .describe('The name of the destination, e.g., "Paris".'),
});
export type DestinationInfoInput = z.infer<typeof DestinationInfoInputSchema>;

const DestinationInfoOutputSchema = z.object({
  summary: z
    .string()
    .describe('A brief, engaging summary of the destination.'),
  nearbyPlaces: z
    .array(
      z.object({
        name: z.string(),
        description: z.string(),
      })
    )
    .describe('A list of 3 nearby tourist attractions.'),
  famousFoods: z
    .array(
      z.object({
        name: z.string(),
        description: z.string(),
      })
    )
    .describe('A list of 3 famous local foods or restaurants.'),
});
export type DestinationInfoOutput = z.infer<
  typeof DestinationInfoOutputSchema
>;

export async function getDestinationInfo(
  input: DestinationInfoInput
): Promise<DestinationInfoOutput> {
  // NOTE: This is a temporary solution for users without a Gemini API key or when the service is unavailable.
  if (!process.env.GOOGLE_API_KEY && !process.env.GOOGLE_GENAI_API_KEY) {
      console.log("Using mock data because no Google AI API key is set.");
      return getMockDestinationInfo(input.name);
  }

  try {
    return await destinationInfoFlow(input);
  } catch (e) {
    console.error("AI flow failed, returning mock data.", e);
    return getMockDestinationInfo(input.name);
  }
}

function getMockDestinationInfo(name: string): DestinationInfoOutput {
  return {
    summary: `This is a mock summary for ${name}. The real-time description will appear here when you provide an API key.`,
    nearbyPlaces: [
      { name: "Mock Attraction 1", description: "A famous landmark that is a must-see for every visitor." },
      { name: "Mock Attraction 2", description: "A beautiful and serene park, perfect for a relaxing afternoon." },
      { name: "Mock Attraction 3", description: "An interesting museum with exhibits on local history and culture." },
    ],
    famousFoods: [
      { name: "Mock Dish 1", description: "A traditional local dish that offers a unique culinary experience." },
      { name: "Mock Dish 2", description: "A popular street food, loved by locals and tourists alike." },
      { name: "Mock Dish 3", description: "A must-try dessert that will satisfy your sweet tooth." },
    ],
  };
}


const destinationInfoFlow = ai.defineFlow(
  {
    name: 'destinationInfoFlow',
    inputSchema: DestinationInfoInputSchema,
    outputSchema: DestinationInfoOutputSchema,
  },
  async (input) => {
    const prompt = ai.definePrompt({
      name: 'destinationInfoPrompt',
      input: { schema: DestinationInfoInputSchema },
      output: { schema: DestinationInfoOutputSchema },
      prompt: `You are a world-class travel expert. A user is asking for information about {{{name}}}.
      
      Please provide the following information based on real-world data:
      1.  A short, engaging summary of the destination.
      2.  A list of exactly 3 popular nearby tourist attractions with a brief description for each.
      3.  A list of exactly 3 famous local foods or dishes with a brief description for each.
      
      Take information from Google.
      Ensure your response is structured as a valid JSON object matching the provided schema.`,
    });
    
    const { output } = await prompt(input);
    return output!;
  }
);
