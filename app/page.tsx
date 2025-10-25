'use client';

import { useEffect, useState, useMemo } from 'react';
import { StatsOverview } from '@/components/stats-overview';
import { FiltersPanel } from '@/components/filters-panel';
import { CompaniesTable } from '@/components/companies-table';
import { CompanyDetailDialog } from '@/components/company-detail-dialog';
import { Button } from '@/components/ui/button';
import {
  processCompanies,
  calculateStats,
  filterCompanies,
  sortCompanies,
  getUniqueCategories,
} from '@/lib/data-processor';
import type { Company, ProcessedCompany, WebsiteStatus, OpportunityLevel } from '@/lib/types';
import { ArrowUpDown, Loader2 } from 'lucide-react';

export default function DashboardPage() {
  const [rawData, setRawData] = useState<Company[]>([]);
  const [processedData, setProcessedData] = useState<ProcessedCompany[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCompany, setSelectedCompany] = useState<ProcessedCompany | null>(null);

  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWebsiteStatuses, setSelectedWebsiteStatuses] = useState<WebsiteStatus[]>([]);
  const [selectedOpportunityLevels, setSelectedOpportunityLevels] = useState<OpportunityLevel[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'name' | 'score' | 'reviews' | 'rating'>('score');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Load data
  useEffect(() => {
    fetch('/dataset.json')
      .then((res) => res.json())
      .then((data: Company[]) => {
        setRawData(data);
        const processed = processCompanies(data);
        setProcessedData(processed);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error loading data:', error);
        setLoading(false);
      });
  }, []);

  // Get unique categories
  const availableCategories = useMemo(() => getUniqueCategories(processedData), [processedData]);

  // Apply filters and sorting
  const filteredAndSortedData = useMemo(() => {
    const filtered = filterCompanies(processedData, {
      searchQuery,
      websiteStatus: selectedWebsiteStatuses,
      opportunityLevel: selectedOpportunityLevels,
      categories: selectedCategories,
    });
    return sortCompanies(filtered, sortBy, sortOrder);
  }, [processedData, searchQuery, selectedWebsiteStatuses, selectedOpportunityLevels, selectedCategories, sortBy, sortOrder]);

  // Calculate stats
  const stats = useMemo(() => calculateStats(processedData), [processedData]);
  const filteredStats = useMemo(() => calculateStats(filteredAndSortedData), [filteredAndSortedData]);

  // Filter handlers
  const handleWebsiteStatusToggle = (status: WebsiteStatus) => {
    setSelectedWebsiteStatuses((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    );
  };

  const handleOpportunityLevelToggle = (level: OpportunityLevel) => {
    setSelectedOpportunityLevels((prev) =>
      prev.includes(level)
        ? prev.filter((l) => l !== level)
        : [...prev, level]
    );
  };

  const handleCategoryToggle = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedWebsiteStatuses([]);
    setSelectedOpportunityLevels([]);
    setSelectedCategories([]);
  };

  // Quick filters
  const applyHighOpportunityFilter = () => {
    setSelectedWebsiteStatuses(['no-website', 'social-media-only']);
    setSelectedOpportunityLevels(['high']);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8 space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Business Opportunities Dashboard</h1>
          <p className="text-muted-foreground">
            Identify companies that need websites and grow your web design business
          </p>
        </div>

        {/* Stats Overview */}
        <StatsOverview stats={stats} />

        {/* Quick Actions */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={applyHighOpportunityFilter}
          >
            Show High Opportunities
          </Button>
          <Button
            variant="outline"
            onClick={() => setSelectedWebsiteStatuses(['no-website'])}
          >
            No Website Only
          </Button>
          <Button
            variant="outline"
            onClick={() => setSelectedWebsiteStatuses(['social-media-only'])}
          >
            Social Media Only
          </Button>
        </div>

        {/* Filters */}
        <FiltersPanel
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedWebsiteStatuses={selectedWebsiteStatuses}
          onWebsiteStatusToggle={handleWebsiteStatusToggle}
          selectedOpportunityLevels={selectedOpportunityLevels}
          onOpportunityLevelToggle={handleOpportunityLevelToggle}
          availableCategories={availableCategories}
          selectedCategories={selectedCategories}
          onCategoryToggle={handleCategoryToggle}
          onClearFilters={handleClearFilters}
        />

        {/* Results Summary */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Showing {filteredAndSortedData.length} of {stats.total} companies
            {(searchQuery || selectedWebsiteStatuses.length > 0 || selectedOpportunityLevels.length > 0) && (
              <span className="ml-2">
                ({filteredStats.highOpportunity} high, {filteredStats.mediumOpportunity} medium opportunities)
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (sortBy === 'score') {
                  setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                } else {
                  setSortBy('score');
                  setSortOrder('desc');
                }
              }}
            >
              Score
              {sortBy === 'score' && <ArrowUpDown className="ml-2 h-4 w-4" />}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (sortBy === 'reviews') {
                  setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                } else {
                  setSortBy('reviews');
                  setSortOrder('desc');
                }
              }}
            >
              Reviews
              {sortBy === 'reviews' && <ArrowUpDown className="ml-2 h-4 w-4" />}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (sortBy === 'rating') {
                  setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                } else {
                  setSortBy('rating');
                  setSortOrder('desc');
                }
              }}
            >
              Rating
              {sortBy === 'rating' && <ArrowUpDown className="ml-2 h-4 w-4" />}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                if (sortBy === 'name') {
                  setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
                } else {
                  setSortBy('name');
                  setSortOrder('asc');
                }
              }}
            >
              Name
              {sortBy === 'name' && <ArrowUpDown className="ml-2 h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Companies Table */}
        <CompaniesTable
          companies={filteredAndSortedData}
          onCompanyClick={setSelectedCompany}
        />

        {/* Company Detail Dialog */}
        <CompanyDetailDialog
          company={selectedCompany}
          open={selectedCompany !== null}
          onOpenChange={(open) => !open && setSelectedCompany(null)}
        />
      </div>
    </div>
  );
}
