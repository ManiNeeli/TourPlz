'use server';
/**
 * @fileOverview A flow to get a cost estimate for travel-related expenses.
 *
 * - getCostEstimation - A function that fetches a price range for a given category and location.
 * - CostEstimationInput - The input type for the getCostEstimation function.
 * - CostEstimationOutput - The return type for the getCostEstimation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const CostEstimationInputSchema = z.object({
  destination: z.string().describe('The destination city and country, e.g., "Paris, France".'),
  category: z.enum(['flight', 'hotel', 'restaurant']).describe('The category of the expense to estimate.'),
});
export type CostEstimationInput = z.infer<typeof CostEstimationInputSchema>;

const CostEstimationOutputSchema = z.object({
    estimate: z.string().describe('A descriptive sentence stating the estimated cost range in the local currency. For example, "A one-night stay typically costs between 150-300 EUR." or "A round-trip flight costs around ¥50,000 - ¥80,000."'),
});
export type CostEstimationOutput = z.infer<typeof CostEstimationOutputSchema>;


export async function getCostEstimation(
  input: CostEstimationInput
): Promise<CostEstimationOutput> {
  // NOTE: This is a temporary solution for users without a Gemini API key or when the service is unavailable.
  if (!process.env.GOOGLE_API_KEY && !process.env.GOOGLE_GENAI_API_KEY) {
    console.log("Using mock data because no Google AI API key is set.");
    return { estimate: `This is a mock estimate for a ${input.category} in ${input.destination}. A real-time estimate will appear here when an API key is provided.` };
  }

  try {
    return await costEstimationFlow(input);
  } catch (e) {
    console.error("AI flow failed, returning mock data.", e);
    return { estimate: `Failed to get a smart estimate for a ${input.category} in ${input.destination}.` };
  }
}

const costEstimationFlow = ai.defineFlow(
  {
    name: 'costEstimationFlow',
    inputSchema: CostEstimationInputSchema,
    outputSchema: CostEstimationOutputSchema,
  },
  async ({ destination, category }) => {
    const prompt = ai.definePrompt({
      name: 'costEstimationPrompt',
      input: { schema: CostEstimationInputSchema },
      output: { schema: CostEstimationOutputSchema },
      prompt: `You are a travel cost estimation expert. A user wants to know the typical cost for a '{{category}}' in '{{destination}}'.
      
      Based on current, real-world data from Google, provide a brief, one-sentence estimate of the price range.
      
      IMPORTANT: The estimate MUST be in the local currency of the destination. Use the appropriate currency symbol (e.g., €, £, ¥) or currency code (e.g., INR, AUD).
      
      Example for a hotel in Paris: "A one-night stay in a mid-range hotel typically costs between 150-300 EUR."
      Example for a flight to Tokyo: "A round-trip economy flight from a major international hub costs around ¥70,000 - ¥120,000."
      Example for a restaurant in New York: "A mid-range dinner for two typically costs between $100 - $180 USD."
      
      Ensure your response is structured as a valid JSON object matching the provided schema.`,
    });

    const { output } = await prompt({ destination, category });
    return output!;
  }
);
