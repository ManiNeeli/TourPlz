"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Sparkles, UtensilsCrossed, Pizza, Loader2 } from "lucide-react";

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

export default function FoodPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [location, setLocation] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [isEstimating, setIsEstimating] = useState(false);

  const handleSearch = () => {
    setIsSearching(true);
    // Simulate a search operation
    setTimeout(() => {
        setIsSearching(false);
        toast({
            title: "🍽️ No tables found",
            description: "We couldn't find any tables for your search. Try a different location or cuisine.",
        });
    }, 2000);
  };


  const handleAiEstimate = async () => {
    if (!location) {
      toast({
        variant: "destructive",
        title: "Location needed",
        description: "Please enter a location to get a cost estimate.",
      });
      return;
    }
    setIsEstimating(true);
    try {
      const result = await getCostEstimation({ destination: location, category: 'restaurant' });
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
        <h1 className="text-4xl md:text-5xl font-headline tracking-tight">Reserve Your Table</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Discover amazing dining experiences and book a table in advance.
        </p>
      </div>

      <Card className="shadow-lg bg-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <UtensilsCrossed className="h-6 w-6 text-primary"/>
            <span>Find a Restaurant</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div className="space-y-2">
              <Label htmlFor="location">Location / Restaurant</Label>
              <Input id="location" placeholder="e.g., Downtown, Paris" value={location} onChange={(e) => setLocation(e.target.value)} />
            </div>
             <div className="space-y-2">
              <Label htmlFor="cuisine">Cuisine</Label>
              <Select defaultValue="any">
                <SelectTrigger id="cuisine">
                  <SelectValue placeholder="Select a cuisine" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any Cuisine</SelectItem>
                  <SelectItem value="italian">Italian</SelectItem>
                  <SelectItem value="japanese">Japanese</SelectItem>
                  <SelectItem value="mexican">Mexican</SelectItem>
                  <SelectItem value="indian">Indian</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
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
            <Button size="lg" onClick={handleSearch} disabled={isSearching}>
              {isSearching ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              {isSearching ? "Searching..." : "Find Tables"}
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
        <Pizza className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-xl font-semibold">Find a restaurant to see results</h3>
        <p className="mt-2 text-muted-foreground">Your next delicious meal is just a few clicks away.</p>
      </div>
    </div>
  );
}
