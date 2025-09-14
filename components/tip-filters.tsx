"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { categories, tipTypes } from "@/lib/tips-data";

interface TipFiltersProps {
  selectedCategory: string;
  selectedType: string;
  onCategoryChange: (category: string) => void;
  onTypeChange: (type: string) => void;
  tipCounts: { [key: string]: number };
}

export function TipFilters({
  selectedCategory,
  selectedType,
  onCategoryChange,
  onTypeChange,
  tipCounts,
}: TipFiltersProps) {
  return (
    <div className="space-y-6">
      {/* Type Filter */}
      <div>
        <h3 className="text-sm font-medium mb-3">Type</h3>
        <div className="flex flex-wrap gap-2">
          {tipTypes.map((type) => (
            <Button
              key={type.value}
              variant={selectedType === type.value ? "default" : "outline"}
              size="sm"
              onClick={() => onTypeChange(type.value)}
              className="h-8"
            >
              {type.label}
              {type.value !== "all" && (
                <Badge variant="secondary" className="ml-2 text-xs">
                  {tipCounts[type.value] || 0}
                </Badge>
              )}
            </Button>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <h3 className="text-sm font-medium mb-3">Category</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => onCategoryChange(category)}
              className="h-8"
            >
              {category}
              <Badge variant="secondary" className="ml-2 text-xs">
                {tipCounts[category] || 0}
              </Badge>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
