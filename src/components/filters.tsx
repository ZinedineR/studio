'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Slider } from './ui/slider';

type FiltersProps = {
  availableNiches: string[];
  filters: {
    niches: string[];
    priceRange: [number, number];
  };
  onFilterChange: (newFilters: { niches: string[]; priceRange: [number, number] }) => void;
};

export function Filters({ availableNiches, filters, onFilterChange }: FiltersProps) {
  const handleNicheChange = (niche: string) => {
    const newNiches = filters.niches.includes(niche)
      ? filters.niches.filter(n => n !== niche)
      : [...filters.niches, niche];
    onFilterChange({ ...filters, niches: newNiches });
  };

  const handlePriceChange = (newRange: [number, number]) => {
    onFilterChange({ ...filters, priceRange: newRange });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Filter Books</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <h4 className="font-semibold text-md">Niche</h4>
          <div className="space-y-2">
            {availableNiches.map(niche => (
              <div key={niche} className="flex items-center space-x-2">
                <Checkbox
                  id={niche}
                  checked={filters.niches.includes(niche)}
                  onCheckedChange={() => handleNicheChange(niche)}
                />
                <Label htmlFor={niche} className="capitalize font-normal">
                  {niche}
                </Label>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-3">
            <div className="flex justify-between items-center">
                <h4 className="font-semibold text-md">Price Range</h4>
                <span className="text-sm text-muted-foreground">
                    ${filters.priceRange[0]} - ${filters.priceRange[1]}
                </span>
            </div>
          <Slider
            value={filters.priceRange}
            onValueChange={handlePriceChange}
            max={50}
            step={1}
          />
        </div>
      </CardContent>
    </Card>
  );
}
