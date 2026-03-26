'use server';
/**
 * @fileOverview A flow to generate a personalized trip itinerary.
 *
 * - generateTripPlan - A function that creates a travel plan based on user preferences.
 * - TripPlanInput - The input type for the generateTripPlan function.
 * - TripPlanOutput - The return type for the generateTripPlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const TripPlanInputSchema = z.object({
  startPoint: z
    .string()
    .min(1, 'Please enter a starting point.')
    .describe('The starting city and country, e.g., "New York, USA".'),
  numberOfPlaces: z.coerce
    .number()
    .min(1, "Please enter at least one place.")
    .describe('The number of different places or cities the user wants to visit.'),
  days: z.coerce
    .number()
    .min(1)
    .max(14)
    .describe('The total number of days for the trip.'),
  interests: z.string().describe('A comma-separated list of user interests, e.g., "art, history, food, adventure, religious".'),
  maxDistance: z.coerce
    .number()
    .positive('Distance must be a positive number.')
    .describe('The maximum distance in kilometers the user is willing to travel from the starting point to create a travel radius.'),
});
export type TripPlanInput = z.infer<typeof TripPlanInputSchema>;

const DailyPlanSchema = z.object({
  day: z.number().describe('The day number of the itinerary.'),
  location: z.string().describe('The city or location for the day\'s activities.'),
  theme: z.string().describe('A theme for the day, e.g., "Historical Exploration".'),
  activities: z
    .array(
      z.object({
        time: z.string().describe('The suggested time for the activity, e.g., "Morning" or "9:00 AM".'),
        description: z.string().describe('A detailed description of the activity.'),
      })
    )
    .describe('A list of activities planned for the day.'),
  transportToNext: z.string().optional().describe('Suggested mode of transport (e.g., "Drive", "Train", "Bus") to the next day\'s location, if it is different. Do not include for the last day.'),
});

const SingleTripPlanSchema = z.object({
    title: z.string().describe('A catchy title for this specific trip plan.'),
    summary: z.string().describe('A brief summary of this overall trip plan, including the main places to be visited.'),
    itinerary: z.array(DailyPlanSchema).describe('A day-by-day itinerary for this trip plan.'),
    imageQuery: z.string().describe('A 1-2 word image search query based on the main destination of the plan, e.g., "Paris France" or "Kyoto Japan". This will be used to fetch a relevant photo.'),
});

const TripPlanOutputSchema = z.object({
    plans: z.array(SingleTripPlanSchema).describe('A list of 4 to 5 different trip plan options.'),
});
export type TripPlanOutput = z.infer<typeof TripPlanOutputSchema>;


export async function generateTripPlan(
  input: TripPlanInput
): Promise<TripPlanOutput> {
  // NOTE: This is a temporary solution for users without a Gemini API key or when the service is unavailable.
  if (!process.env.GOOGLE_API_KEY && !process.env.GOOGLE_GENAI_API_KEY) {
    console.log("Using mock data because no Google AI API key is set.");
    return getMockTripPlan(input);
  }

  try {
    return await tripPlanFlow(input);
  } catch(e) {
    console.error("AI flow failed, returning mock data.", e);
    return getMockTripPlan(input);
  }
}

function getMockTripPlan(input: TripPlanInput): TripPlanOutput {
  const createMockPlan = (option: string) => ({
    title: `A Mock ${input.days}-Day ${option} Tour with ${input.numberOfPlaces} Stops`,
    summary: `This is a mock trip plan starting from ${input.startPoint}. This '${option}' option incorporates your interests in ${input.interests} and covers ${input.numberOfPlaces} mock places within a ${input.maxDistance}km radius.`,
    itinerary: Array.from({ length: input.days }, (_, i) => ({
      day: i + 1,
      location: `Mock City ${ (i % input.numberOfPlaces) + 1 }`,
      theme: `A Day of Mock ${option} Exploration`,
      activities: [
        { time: "Morning", description: `Visit a mock famous landmark. Since you're interested in ${input.interests}, this would be something like a mock museum or historical site.` },
        { time: "Afternoon", description: `Enjoy a mock lunch at a highly-rated local restaurant and explore the nearby mock markets.` },
        { time: "Evening", description: `Experience the local mock culture with an evening show or a walk through a vibrant mock neighborhood.` },
      ],
      transportToNext: (i < input.days -1 && (i+1) % 2 === 0) ? "Train" : "Drive",
    })),
    imageQuery: input.startPoint.split(',')[0] || "travel",
  });

  return {
    plans: [
        createMockPlan("Relaxed"),
        createMockPlan("Adventurous"),
        createMockPlan("Cultural"),
        createMockPlan("Foodie")
    ]
  };
}

const tripPlanFlow = ai.defineFlow(
  {
    name: 'tripPlanFlow',
    inputSchema: TripPlanInputSchema,
    outputSchema: TripPlanOutputSchema,
  },
  async (input) => {
    const prompt = ai.definePrompt({
      name: 'tripPlanPrompt',
      input: { schema: TripPlanInputSchema },
      output: { schema: TripPlanOutputSchema },
      prompt: `You are an expert travel agent who creates multi-destination round trip plans. Create 4 to 5 distinct, detailed, day-by-day itinerary options for a tour that starts and ends at the user's starting point. Each plan should be unique and cater to slightly different styles (e.g., one relaxed, one packed with activities, one budget-focused).

The user's trip details are:
- Starting from: {{{startPoint}}}
- Number of places to visit: {{{numberOfPlaces}}}
- Total Duration: {{{days}}} days
- Interests/Trip Type: {{{interests}}}
- Maximum travel radius from start point: {{{maxDistance}}} km.

Your task is to:
1. Create a round trip that logically starts from and returns to {{{startPoint}}} within the {{{days}}}-day duration.
2. If the travel radius ({{{maxDistance}}} km) is very large, consider places all over the country. Otherwise, strictly search within the specified travel radius from {{{startPoint}}}. Do not just focus on places close to the starting point; consider the full area.
3. From your search, identify a set of interesting and distinct places (cities, towns, or major points of interest) that STRONGLY align with the user's stated interests: "{{{interests}}}". The total number of unique places across the entire itinerary for a single plan MUST be EXACTLY {{{numberOfPlaces}}}. Do not suggest more or fewer places than this number. The selection of these places must be based ONLY on the user's interests.
4. If the travel distance is large and the number of places to visit is small, prioritize only the most visited and important destinations within that radius that fit the user's interests.
5. For each of the 4-5 trip plans, provide:
    a. A catchy, unique title for the plan.
    b. A brief summary of that specific plan's focus and the main places it covers.
    c. A detailed itinerary for each day, specifying:
        i. The location for the day.
        ii. A theme for the day's activities.
        iii. A few activities (with suggested times).
        iv. A suggested mode of transport ('transportToNext' like "Drive", "Train", "Bus", etc.) to the next day's location if it's different. Omit this for the last day.
    d. An 'imageQuery' which is a 1-2 word search query for a relevant photo of the main highlight of the trip (e.g., "Eiffel Tower" or "Kyoto Japan").
6. Take information from Google to ensure places, travel times, and suggestions are realistic and accurate. This applies to all aspects of the plan, including the imageQuery.

Ensure your response is structured as a valid JSON object matching the provided schema, containing a list of plans.`,
    });

    const { output } = await prompt(input);
    return output!;
  }
);
