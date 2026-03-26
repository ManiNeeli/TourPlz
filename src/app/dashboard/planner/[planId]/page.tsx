
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getGeneratedPlan } from "../page";
import type { SingleTripPlanSchema } from "@/ai/flows/trip-plan-flow";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, BedDouble, Bus, Car, Plane, Train, Clock, MapPin } from "lucide-react";

// We have to re-declare the type here because it's not exported from the server action file.
import { z } from "zod";
const DailyPlanSchema = z.object({
  day: z.number(),
  location: z.string(),
  theme: z.string(),
  activities: z.array(z.object({ time: z.string(), description: z.string() })),
  transportToNext: z.string().optional(),
});
const SingleTripPlanSchema = z.object({
  title: z.string(),
  summary: z.string(),
  itinerary: z.array(DailyPlanSchema),
  imageQuery: z.string(),
});
type Plan = z.infer<typeof SingleTripPlanSchema>;


export default function PlanDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [plan, setPlan] = useState<Plan | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const planId = parseInt(params.planId as string, 10);
    const generatedPlanOutput = getGeneratedPlan();

    if (
      generatedPlanOutput &&
      generatedPlanOutput.plans &&
      generatedPlanOutput.plans[planId]
    ) {
      setPlan(generatedPlanOutput.plans[planId]);
    } else {
      setError("Trip plan not found. Please generate a new plan.");
    }
  }, [params.planId]);

  if (error) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-8 text-center">
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
        <Button onClick={() => router.push("/dashboard/planner")} className="mt-4">
          <ArrowLeft className="mr-2 h-4 w-4" /> Go Back to Planner
        </Button>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="container mx-auto max-w-4xl px-4 py-8 text-center">
        Loading trip details...
      </div>
    );
  }
  
  const planImages = [1, 2, 3, 4].map(seed => {
    const query = plan.imageQuery || "travel";
    return {
      src: `https://picsum.photos/seed/${seed}/${query.length + seed}/400/400`,
      hint: query,
    };
  });

  const uniqueLocations = Array.from(new Set(plan.itinerary.map(day => day.location)));
  
  const getTransportIcon = (transport?: string) => {
    if (!transport) return null;
    const transportMode = transport.toLowerCase();
    if (transportMode.includes("train")) return <Train className="h-5 w-5" />;
    if (transportMode.includes("bus")) return <Bus className="h-5 w-5" />;
    if (transportMode.includes("car") || transportMode.includes("drive")) return <Car className="h-5 w-5" />;
    return null;
  };


  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      <Button onClick={() => router.back()} variant="ghost" className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back
      </Button>

      <div className="space-y-4 mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-headline tracking-tight">{plan.title}</h1>
        <p className="max-w-3xl mx-auto text-lg text-muted-foreground">{plan.summary}</p>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {planImages.map((img, index) => (
          <div key={index} className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg">
            <Image
              src={img.src}
              alt={`${plan.title} gallery image ${index + 1}`}
              fill
              className="object-cover"
              data-ai-hint={img.hint}
            />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <h2 className="text-3xl font-headline">Daily Itinerary</h2>
              {plan.itinerary.map((dailyPlan, index) => (
                <Card key={dailyPlan.day} className="shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-4">
                      <span className="bg-primary text-primary-foreground rounded-full h-10 w-10 flex items-center justify-center text-xl font-bold">{dailyPlan.day}</span>
                      <div className="flex-1">
                        <p className="text-2xl font-headline">{dailyPlan.theme}</p>
                        <p className="text-base font-normal text-muted-foreground flex items-center gap-2 mt-1">
                          <MapPin className="h-4 w-4" /> {dailyPlan.location}
                        </p>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 pl-16">
                      {dailyPlan.activities.map((activity, actIndex) => (
                        <div key={actIndex} className="flex gap-4">
                           <div className="flex flex-col items-center">
                              <Clock className="h-5 w-5 text-primary"/>
                              <div className="h-full w-px bg-border my-1"></div>
                           </div>
                          <div>
                            <p className="font-semibold">{activity.time}</p>
                            <p className="text-muted-foreground">{activity.description}</p>
                          </div>
                        </div>
                      ))}

                    {dailyPlan.transportToNext && (
                       <div className="mt-6 flex items-center justify-start gap-3 text-sm font-semibold text-primary">
                         {getTransportIcon(dailyPlan.transportToNext)}
                         <span>{dailyPlan.transportToNext} to {plan.itinerary[index+1]?.location}</span>
                       </div>
                    )}
                  </CardContent>
                </Card>
              ))}
        </div>
        <div className="lg:col-span-1 space-y-6">
            <Card className="shadow-lg sticky top-24">
                <CardHeader>
                    <CardTitle>Book Your Trip</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-muted-foreground text-sm">Find hotels and transportation for your adventure.</p>
                    <h3 className="font-semibold">Stays</h3>
                    {uniqueLocations.map(location => (
                        <Button key={location} asChild className="w-full">
                           <Link href={`/dashboard/rooms?destination=${encodeURIComponent(location)}`} target="_blank">
                             <BedDouble className="mr-2"/> Book a stay in {location}
                           </Link>
                        </Button>
                    ))}
                     <h3 className="font-semibold pt-4">Transportation</h3>
                     <Button asChild className="w-full">
                        <Link href={`/dashboard/flights?destination=${encodeURIComponent(uniqueLocations[0])}`} target="_blank">
                             <Plane className="mr-2"/> Book Flights
                        </Link>
                     </Button>
                    {uniqueLocations.length > 1 && (
                        <Button asChild className="w-full" variant="secondary">
                            <Link href={`/dashboard/transportation?locations=${encodeURIComponent(JSON.stringify(uniqueLocations))}`} target="_blank">
                                <Car className="mr-2"/> Book Ground Travel
                            </Link>
                        </Button>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}


