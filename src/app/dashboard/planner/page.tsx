"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Sparkles, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  generateTripPlan,
  type TripPlanInput,
  type TripPlanOutput,
} from "@/ai/flows/trip-plan-flow";
import { Checkbox } from "@/components/ui/checkbox";

const interestsList = [
    { id: 'adventure', label: 'Adventure' },
    { id: 'religious', label: 'Religious' },
    { id: 'traditional', label: 'Traditional' },
    { id: 'hiking', label: 'Hiking' },
    { id: 'photography', label: 'Photography' },
    { id: 'art', label: 'Art & Culture' },
    { id: 'foodie', label: 'Foodie' },
    { id: 'relaxation', label: 'Relaxation' },
    { id: 'nightlife', label: 'Nightlife' },
    { id: 'shopping', label: 'Shopping' },
] as const;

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
    .min(1, "Trip must be at least 1 day.")
    .max(14, "Trip cannot be longer than 14 days.")
    .describe('The total number of days for the trip.'),
  interests: z
    .array(z.string())
    .refine((value) => value.some((item) => item), {
        message: "You have to select at least one interest.",
    })
    .describe('A comma-separated list of user interests, e.g., "art, history, food, adventure, religious".'),
  maxDistance: z.coerce
    .number()
    .positive('Distance must be a positive number.')
    .describe('The maximum distance in kilometers the user is willing to travel from the main destination.'),
});

// Store plan in memory to pass to detail page
let lastGeneratedPlan: TripPlanOutput | null = null;

export default function PlannerPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof TripPlanInputSchema>>({
    resolver: zodResolver(TripPlanInputSchema),
    defaultValues: {
      startPoint: "",
      numberOfPlaces: 3,
      days: 5,
      interests: [],
      maxDistance: 300,
    },
  });

  const onSubmit: SubmitHandler<z.infer<typeof TripPlanInputSchema>> = async (data) => {
    setIsLoading(true);
    setError(null);
    try {
      const apiInput: TripPlanInput = {
        ...data,
        interests: data.interests.join(", "),
      };
      const result = await generateTripPlan(apiInput);
      lastGeneratedPlan = result; // Save result to be accessed by other pages
      router.push('/dashboard/planner/results');
    } catch (e) {
      console.error(e);
      setError("Failed to generate trip plan. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <div className="flex justify-center">
        <div className="max-w-xl w-full">
            <div className="space-y-4 mb-8 text-center">
                <Sparkles className="h-12 w-12 text-primary mx-auto" />
                <h1 className="text-4xl md:text-5xl font-headline tracking-tight">
                Make Your Dream Come True
                </h1>
                <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
                Your personalized adventure is just a few clicks away. Let us craft the perfect itinerary for you.
                </p>
            </div>
            
            <Card className="shadow-lg bg-card">
                <CardHeader>
                <CardTitle>Plan Your Adventure</CardTitle>
                <CardDescription>
                    Fill in the details below to get started.
                </CardDescription>
                </CardHeader>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <CardContent className="space-y-4">
                     {error && (
                        <Alert variant="destructive">
                            <AlertTitle>Error</AlertTitle>
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}
                    <FormField
                        control={form.control}
                        name="startPoint"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Starting Point</FormLabel>
                            <FormControl>
                            <Input
                                placeholder="e.g., New Delhi, India"
                                {...field}
                            />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <FormField
                        control={form.control}
                        name="numberOfPlaces"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel># of Places</FormLabel>
                            <FormControl>
                                <Input type="number" min="1" max="10" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="days"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel># of Days</FormLabel>
                            <FormControl>
                                <Input type="number" min="1" max="14" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </div>
                    <FormField
                        control={form.control}
                        name="maxDistance"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Max Travel Radius (in km)</FormLabel>
                            <FormControl>
                            <Input type="number" min="0" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="interests"
                        render={() => (
                            <FormItem>
                                <div className="mb-4">
                                    <FormLabel>Trip Type & Interests</FormLabel>
                                    <FormDescription>
                                        Select the types of activities you're interested in.
                                    </FormDescription>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {interestsList.map((item) => (
                                    <FormField
                                    key={item.id}
                                    control={form.control}
                                    name="interests"
                                    render={({ field }) => {
                                        return (
                                        <FormItem
                                            key={item.id}
                                            className="flex flex-row items-start space-x-3 space-y-0"
                                        >
                                            <FormControl>
                                            <Checkbox
                                                checked={field.value?.includes(item.id)}
                                                onCheckedChange={(checked) => {
                                                return checked
                                                    ? field.onChange([...(field.value || []), item.id])
                                                    : field.onChange(
                                                        field.value?.filter(
                                                        (value) => value !== item.id
                                                        )
                                                    )
                                                }}
                                            />
                                            </FormControl>
                                            <FormLabel className="font-normal">
                                            {item.label}
                                            </FormLabel>
                                        </FormItem>
                                        )
                                    }}
                                    />
                                ))}
                                </div>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    </CardContent>
                    <CardFooter>
                    <Button type="submit" className="w-full" disabled={isLoading} variant="brand">
                        {isLoading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Creating Your Plans...
                        </>
                        ) : (
                        <>
                            <Sparkles className="mr-2 h-4 w-4" />
                            Create My Trip
                        </>
                        )}
                    </Button>
                    </CardFooter>
                </form>
                </Form>
            </Card>
        </div>
      </div>
    </div>
  );
}

// Exporting this function so it can be used on other pages
export function getGeneratedPlan() {
  return lastGeneratedPlan;
}
