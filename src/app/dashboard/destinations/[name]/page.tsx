
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { Hotel, LandPlot, UtensilsCrossed } from "lucide-react";
import { getDestinationInfo, type DestinationInfoOutput } from "@/ai/flows/destination-info-flow";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import imageData from "@/lib/placeholder-images.json";
import { Card, CardContent } from "@/components/ui/card";

type DestinationDetailPageProps = {
  params: { name: string };
};

export default function DestinationDetailPage({ params }: DestinationDetailPageProps) {
  const routeParams = useParams();
  const destinationName = decodeURIComponent(routeParams.name as string);
  const [isLoading, setIsLoading] = useState(false);
  const [info, setInfo] = useState<DestinationInfoOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (destinationName && !info && !error) {
      setIsLoading(true);
      const fetchInfo = async () => {
        try {
          const result = await getDestinationInfo({ name: destinationName });
          setInfo(result);
        } catch (e) {
          console.error(e);
          setError("We couldn't fetch the details for this destination. Please try again later.");
        } finally {
          setIsLoading(false);
        }
      };
      fetchInfo();
    }
  }, [destinationName, info, error]);

  const destinationImages = [
    imageData.gallery1,
    imageData.gallery2,
    imageData.gallery3,
    imageData.gallery4,
  ];

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <div className="space-y-4 mb-8">
        <h1 className="text-4xl md:text-5xl font-headline tracking-tight">{destinationName}</h1>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {destinationImages.map((img, index) => (
          <div key={index} className="relative aspect-square">
            <Image
              src={img.src}
              alt={`${destinationName} gallery image ${index + 1}`}
              fill
              className="object-cover rounded-lg"
              data-ai-hint={img.hint}
            />
          </div>
        ))}
      </div>
      
      <Card className="shadow-lg bg-card">
        <CardContent className="p-6">
        {isLoading && <InfoSkeleton />}
        {error && (
          <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {info && <InfoDisplay info={info} name={destinationName} />}
        </CardContent>
      </Card>

    </div>
  );
}

function InfoSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-6 w-1/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-12 w-full" />
      </div>
    </div>
  )
}

function InfoDisplay({ info, name }: { info: DestinationInfoOutput, name: string }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold mb-2 font-headline">About {name}</h3>
        <p className="text-muted-foreground">{info.summary}</p>
      </div>

      <Accordion type="multiple" defaultValue={["places", "hotels", "foods"]} className="w-full">
        <AccordionItem value="places">
          <AccordionTrigger className="text-lg font-semibold">
            <LandPlot className="mr-2 h-5 w-5 text-primary" /> Nearby Attractions
          </AccordionTrigger>
          <AccordionContent>
            <ul className="list-none pt-2 space-y-3">
              {info.nearbyPlaces.map((item) => (
                <li key={item.name}>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="hotels">
          <AccordionTrigger className="text-lg font-semibold">
            <Hotel className="mr-2 h-5 w-5 text-primary" /> Recommended Hotels
          </AccordionTrigger>
          <AccordionContent>
            <ul className="list-none pt-2 space-y-3">
              {info.nearbyHotels.map((item) => (
                <li key={item.name}>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="foods">
          <AccordionTrigger className="text-lg font-semibold">
            <UtensilsCrossed className="mr-2 h-5 w-5 text-primary" /> Famous Foods
          </AccordionTrigger>
          <AccordionContent>
            <ul className="list-none pt-2 space-y-3">
              {info.famousFoods.map((item) => (
                <li key={item.name}>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
