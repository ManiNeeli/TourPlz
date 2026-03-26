"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Sparkles, BedDouble, Users, Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { getCostEstimation } from "@/ai/flows/cost-estimation-flow";

export default function RoomsPage() {
  const searchParams = useSearchParams();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [destination, setDestination] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [isEstimating, setIsEstimating] = useState(false);

  useEffect(() => {
    const dest = searchParams.get("destination");
    if (dest) {
      setDestination(decodeURIComponent(dest));
    }
  }, [searchParams]);

  const handleSearch = () => {
    setIsSearching(true);
    // Simulate a search operation
    setTimeout(() => {
        setIsSearching(false);
        toast({
            title: "🏨 No hotels found",
            description: "We couldn't find any hotels for your search. Try a different destination or date.",
        });
    }, 2000);
  };

  const handleAiEstimate = async () => {
    if (!destination) {
      toast({
        variant: "destructive",
        title: "Destination needed",
        description: "Please enter a destination to get a cost estimate.",
      });
      return;
    }
    setIsEstimating(true);
    try {
      const result = await getCostEstimation({ destination, category: 'hotel' });
      toast({
        title: "✨ Instant Price Estimate",
        description: result.estimate,
      });
    } catch (e) {
      console.error(e);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not fetch cost estimate.",
      });
    } finally {
      setIsEstimating(false);
    }
  };


  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      <div className="space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-headline tracking-tight">Book Your Perfect Stay</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Find the best hotels and accommodations for your trip. Use our smart assistant to get price estimates.
        </p>
      </div>

      <Card className="shadow-lg bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <BedDouble className="h-6 w-6 text-primary"/>
            <span>Find a Hotel</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div className="space-y-2">
              <Label htmlFor="destination">Destination</Label>
              <Input 
                id="destination" 
                placeholder="e.g., Paris, France" 
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="check-in">Check-in / Check-out</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
              <Label htmlFor="guests">Guests</Label>
              <Select defaultValue="2">
                <SelectTrigger id="guests">
                  <SelectValue placeholder="Select number of guests" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Guest</SelectItem>
                  <SelectItem value="2">2 Guests</SelectItem>
                  <SelectItem value="3">3 Guests</SelectItem>
                  <SelectItem value="4">4 Guests</SelectItem>
                  <SelectItem value="5">5+ Guests</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button size="lg" onClick={handleSearch} disabled={isSearching}>
              {isSearching ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              {isSearching ? "Searching..." : "Search Hotels"}
            </Button>
          </div>
          <div className="mt-4 flex justify-end">
            <Button variant="ghost" className="text-accent hover:text-accent-foreground" onClick={handleAiEstimate} disabled={isEstimating}>
              {isEstimating ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Sparkles className="mr-2 h-4 w-4" />}
              Instant Price Estimate
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <div className="mt-12 text-center">
        <Users className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-xl font-semibold">Search for hotels to see results</h3>
        <p className="mt-2 text-muted-foreground">Your perfect stay is just a search away.</p>
      </div>
    </div>
  );
}
