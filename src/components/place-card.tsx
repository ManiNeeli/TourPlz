
"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

type PlaceCardProps = {
  name: string;
  description: string;
  image: string;
  width: number;
  height: number;
  hint: string;
};

export function PlaceCard({ name, description, image, width, height, hint }: PlaceCardProps) {
  return (
    <Link href={`/dashboard/places/${encodeURIComponent(name)}`}>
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
          <CardFooter className="flex items-center justify-end">
            <div className="text-sm font-semibold text-accent">Explore Details &rarr;</div>
          </CardFooter>
        </Card>
    </Link>
  );
}
