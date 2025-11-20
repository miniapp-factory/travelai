"use client";

import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { HiddenSpotsProps } from "./hidden-spots";

export interface HiddenSpotsProps {
  city: string;
}

export function HiddenSpots({ city }: HiddenSpotsProps) {
  const spots = [
    { name: "Secret Garden", description: "A hidden garden behind the old library." },
    { name: "Hidden Café", description: "A cozy café tucked between two shops." },
    { name: "Underground Gallery", description: "An art gallery beneath the subway." },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Hidden spots in {city}</h2>
      <div className="grid gap-4">
        {spots.map((spot, idx) => (
          <Card key={idx}>
            <CardHeader>
              <CardTitle>{spot.name}</CardTitle>
              <CardDescription>{spot.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
