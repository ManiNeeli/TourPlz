"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

type DestinationCardProps = {
  name: string;
  description: string;
  price: string;
  image: string;
  width: number;
  height: number;
  hint: string;
};

export function DestinationCard({ name, description, price, image, width, height, hint }: DestinationCardProps) {
  return (
    <Link href={`/dashboard/destinations/${encodeURIComponent(name)}`}>
        <Card className="flex flex-col overflow-hidden shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:shadow-primary/30 cursor-pointer h-full bg-card">
          <div className="relative">
            <Image
              src={image}
              alt={name}
              width={width}
              height={height}
              className="w-full object-cover aspect-[3/2]"
              data-ai-hint={hint}
            />
          </div>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">{name}</CardTitle>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-muted-foreground">{description}</p>
          </CardContent>
          <CardFooter className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Starting from</p>
              <p className="text-xl font-bold text-primary">${price}</p>
            </div>
            <div className="text-sm font-semibold text-accent">Explore Details &rarr;</div>
          </CardFooter>
        </Card>
    </Link>
  );
}
