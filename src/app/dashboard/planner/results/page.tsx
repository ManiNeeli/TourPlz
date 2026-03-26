"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Wand2, Loader2, ArrowRight, ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { getGeneratedPlan } from "../page";
import type { TripPlanOutput } from "@/ai/flows/trip-plan-flow";

export default function PlannerResultsPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [planOutput, setPlanOutput] = useState<TripPlanOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const plans = getGeneratedPlan();
    if (plans && plans.plans.length > 0) {
      setPlanOutput(plans);
    } else {
      setError("No trip plans were generated. Please go back and try again.");
    }
    setIsLoading(false);
  }, []);

  const handleViewPlan = (planIndex: number) => {
    router.push(`/dashboard/planner/${planIndex}`);
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
       <Button onClick={() => router.back()} variant="ghost" className="mb-4">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back
      </Button>
      <div className="space-y-4 mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-headline tracking-tight">
          Your Trip Options
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
          Here are a few itineraries created just for you based on your preferences. Select one to see the full details.
        </p>
      </div>

      <div className="space-y-6">
        {isLoading && (
          <>
            <PlanSkeleton />
            <PlanSkeleton />
            <PlanSkeleton />
          </>
        )}
        {error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {planOutput && planOutput.plans.map((plan, index) => (
            <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                    <CardTitle>{plan.title}</CardTitle>
                    <CardDescription>{plan.summary}</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-2">
                        {plan.itinerary.map(p => p.location).filter((v, i, a) => a.indexOf(v) === i).map(location => (
                            <Badge key={location} variant="secondary">{location}</Badge>
                        ))}
                    </div>
                </CardContent>
                <CardFooter>
                    <Button onClick={() => handleViewPlan(index)}>
                        View Full Itinerary <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </CardFooter>
            </Card>
        ))}
        {!isLoading && !error && !planOutput && <PlanPlaceholder />}
      </div>
    </div>
  );
}

function PlanPlaceholder() {
    const router = useRouter();
    return (
        <Card className="shadow-lg min-h-[400px] flex items-center justify-center">
            <div className="text-center py-16 flex flex-col items-center justify-center h-full">
                <Wand2 className="mx-auto h-16 w-16 text-muted-foreground" />
                <h2 className="mt-4 text-2xl font-semibold">No Plans to Display</h2>
                <p className="mt-2 text-muted-foreground max-w-sm">
                    It looks like you haven't generated any plans yet.
                </p>
                <Button onClick={() => router.push('/dashboard/planner')} className="mt-4">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Go Back to the Planner
                </Button>
            </div>
        </Card>
    );
}

function PlanSkeleton() {
    return (
        <Card className="shadow-lg">
            <CardHeader>
                <Skeleton className="h-7 w-3/4" />
                <Skeleton className="h-4 w-full mt-2" />
                <Skeleton className="h-4 w-5/6" />
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap gap-2">
                    <Skeleton className="h-6 w-24" />
                    <Skeleton className="h-6 w-20" />
                    <Skeleton className="h-6 w-28" />
                </div>
            </CardContent>
            <CardFooter>
                <Skeleton className="h-10 w-48" />
            </CardFooter>
        </Card>
    )
}
