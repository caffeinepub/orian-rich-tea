import { useState } from 'react';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

export interface FilterState {
  priceRange: [number, number];
  weights: string[];
  popularity: string[];
}

interface FilterPanelProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

const weightOptions = ['100g', '250g', '500g', '1kg'];
const popularityOptions = ['Best Sellers', 'New Arrivals', 'Top Rated'];

export default function FilterPanel({ filters, onChange }: FilterPanelProps) {
  const toggleWeight = (w: string) => {
    const next = filters.weights.includes(w)
      ? filters.weights.filter(x => x !== w)
      : [...filters.weights, w];
    onChange({ ...filters, weights: next });
  };

  const togglePopularity = (p: string) => {
    const next = filters.popularity.includes(p)
      ? filters.popularity.filter(x => x !== p)
      : [...filters.popularity, p];
    onChange({ ...filters, popularity: next });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-serif font-semibold text-foreground mb-3 text-sm">Price Range</h3>
        <Slider
          min={0}
          max={10000}
          step={100}
          value={filters.priceRange}
          onValueChange={v => onChange({ ...filters, priceRange: v as [number, number] })}
          className="mb-2"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>₹{(filters.priceRange[0] / 100).toFixed(0)}</span>
          <span>₹{(filters.priceRange[1] / 100).toFixed(0)}</span>
        </div>
      </div>

      <div>
        <h3 className="font-serif font-semibold text-foreground mb-3 text-sm">Weight</h3>
        <div className="space-y-2">
          {weightOptions.map(w => (
            <div key={w} className="flex items-center gap-2">
              <Checkbox
                id={`weight-${w}`}
                checked={filters.weights.includes(w)}
                onCheckedChange={() => toggleWeight(w)}
              />
              <Label htmlFor={`weight-${w}`} className="text-sm cursor-pointer">{w}</Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-serif font-semibold text-foreground mb-3 text-sm">Popularity</h3>
        <div className="space-y-2">
          {popularityOptions.map(p => (
            <div key={p} className="flex items-center gap-2">
              <Checkbox
                id={`pop-${p}`}
                checked={filters.popularity.includes(p)}
                onCheckedChange={() => togglePopularity(p)}
              />
              <Label htmlFor={`pop-${p}`} className="text-sm cursor-pointer">{p}</Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
