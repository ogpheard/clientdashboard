'use client';

import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Search, X, Filter } from 'lucide-react';
import type { WebsiteStatus, OpportunityLevel } from '@/lib/types';

interface FiltersPanelProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedWebsiteStatuses: WebsiteStatus[];
  onWebsiteStatusToggle: (status: WebsiteStatus) => void;
  selectedOpportunityLevels: OpportunityLevel[];
  onOpportunityLevelToggle: (level: OpportunityLevel) => void;
  availableCategories: string[];
  selectedCategories: string[];
  onCategoryToggle: (category: string) => void;
  onClearFilters: () => void;
}

const websiteStatusOptions: { value: WebsiteStatus; label: string; description: string }[] = [
  { value: 'no-website', label: 'No Website', description: 'Companies without any website' },
  { value: 'social-media-only', label: 'Social Media Only', description: 'Using Facebook, Instagram, etc.' },
  { value: 'booking-platform', label: 'Booking Platform', description: 'Using Booksy, etc.' },
  { value: 'has-website', label: 'Has Website', description: 'Has their own website' },
];

const opportunityLevelOptions: { value: OpportunityLevel; label: string; description: string }[] = [
  { value: 'high', label: 'High Priority', description: 'Best prospects (70+ score)' },
  { value: 'medium', label: 'Medium Priority', description: 'Good prospects (50-69 score)' },
  { value: 'low', label: 'Lower Priority', description: 'Lower prospects (<50 score)' },
];

export function FiltersPanel({
  searchQuery,
  onSearchChange,
  selectedWebsiteStatuses,
  onWebsiteStatusToggle,
  selectedOpportunityLevels,
  onOpportunityLevelToggle,
  availableCategories,
  selectedCategories,
  onCategoryToggle,
  onClearFilters,
}: FiltersPanelProps) {
  const hasActiveFilters =
    searchQuery.length > 0 ||
    selectedWebsiteStatuses.length > 0 ||
    selectedOpportunityLevels.length > 0 ||
    selectedCategories.length > 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          <CardTitle className="text-lg">Filter Companies</CardTitle>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
          >
            <X className="h-3 w-3" />
            Clear all
          </button>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, location, or category..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-8"
          />
        </div>

        <Separator />

        {/* Website Status */}
        <div className="space-y-3">
          <label className="text-sm font-semibold">Website Status</label>
          <div className="space-y-2">
            {websiteStatusOptions.map((option) => (
              <div key={option.value} className="flex items-start space-x-3">
                <Checkbox
                  id={`website-${option.value}`}
                  checked={selectedWebsiteStatuses.includes(option.value)}
                  onCheckedChange={() => onWebsiteStatusToggle(option.value)}
                />
                <div className="grid gap-1.5 leading-none">
                  <label
                    htmlFor={`website-${option.value}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {option.label}
                  </label>
                  <p className="text-xs text-muted-foreground">{option.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Opportunity Level */}
        <div className="space-y-3">
          <label className="text-sm font-semibold">Opportunity Level</label>
          <div className="space-y-2">
            {opportunityLevelOptions.map((option) => (
              <div key={option.value} className="flex items-start space-x-3">
                <Checkbox
                  id={`opportunity-${option.value}`}
                  checked={selectedOpportunityLevels.includes(option.value)}
                  onCheckedChange={() => onOpportunityLevelToggle(option.value)}
                />
                <div className="grid gap-1.5 leading-none">
                  <label
                    htmlFor={`opportunity-${option.value}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {option.label}
                  </label>
                  <p className="text-xs text-muted-foreground">{option.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Business Categories */}
        <div className="space-y-3">
          <label className="text-sm font-semibold">Business Categories</label>
          <div className="max-h-[300px] overflow-y-auto space-y-2 pr-2">
            {availableCategories.map((category) => (
              <div key={category} className="flex items-center space-x-3">
                <Checkbox
                  id={`category-${category}`}
                  checked={selectedCategories.includes(category)}
                  onCheckedChange={() => onCategoryToggle(category)}
                />
                <label
                  htmlFor={`category-${category}`}
                  className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  {category}
                </label>
              </div>
            ))}
          </div>
          {selectedCategories.length > 0 && (
            <p className="text-xs text-muted-foreground">
              {selectedCategories.length} categor{selectedCategories.length === 1 ? 'y' : 'ies'} selected
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
