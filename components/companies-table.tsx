'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { ProcessedCompany } from '@/lib/types';
import { ArrowUpDown, ExternalLink, MapPin, Star, Phone, Globe } from 'lucide-react';

interface CompaniesTableProps {
  companies: ProcessedCompany[];
  onCompanyClick: (company: ProcessedCompany) => void;
}

function getWebsiteStatusBadge(status: ProcessedCompany['websiteStatus']) {
  switch (status) {
    case 'no-website':
      return <Badge variant="destructive">No Website</Badge>;
    case 'social-media-only':
      return <Badge variant="secondary">Social Media</Badge>;
    case 'booking-platform':
      return <Badge variant="outline">Booking Platform</Badge>;
    case 'has-website':
      return <Badge>Has Website</Badge>;
  }
}

function getOpportunityBadge(level: ProcessedCompany['opportunityLevel'], score: number) {
  const label = `${score}/100`;
  switch (level) {
    case 'high':
      return <Badge variant="destructive">{label}</Badge>;
    case 'medium':
      return <Badge variant="secondary">{label}</Badge>;
    case 'low':
      return <Badge variant="outline">{label}</Badge>;
  }
}

export function CompaniesTable({ companies, onCompanyClick }: CompaniesTableProps) {
  if (companies.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        No companies found matching your filters.
      </div>
    );
  }

  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Company</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Website Status</TableHead>
            <TableHead>Rating</TableHead>
            <TableHead>Opportunity</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {companies.map((company, index) => (
            <TableRow
              key={index}
              className="cursor-pointer hover:bg-muted/50"
              onClick={() => onCompanyClick(company)}
            >
              <TableCell className="font-medium">
                <div className="flex flex-col">
                  <span>{company.title}</span>
                </div>
              </TableCell>
              <TableCell>
                <span className="text-sm text-muted-foreground">{company.categoryName}</span>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-1 text-sm">
                  {company.city ? (
                    <>
                      <MapPin className="h-3 w-3" />
                      {company.city}
                    </>
                  ) : (
                    <span className="text-muted-foreground">Unknown</span>
                  )}
                </div>
              </TableCell>
              <TableCell>{getWebsiteStatusBadge(company.websiteStatus)}</TableCell>
              <TableCell>
                {company.totalScore ? (
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">{company.totalScore.toFixed(1)}</span>
                    <span className="text-xs text-muted-foreground">({company.reviewsCount})</span>
                  </div>
                ) : (
                  <span className="text-sm text-muted-foreground">No reviews</span>
                )}
              </TableCell>
              <TableCell>{getOpportunityBadge(company.opportunityLevel, company.opportunityScore)}</TableCell>
              <TableCell>
                <div className="flex flex-col gap-1 text-xs">
                  {company.phone && (
                    <div className="flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      <span className="truncate max-w-[100px]">{company.phone}</span>
                    </div>
                  )}
                  {company.website && (
                    <div className="flex items-center gap-1">
                      <Globe className="h-3 w-3" />
                      <span className="text-muted-foreground">Available</span>
                    </div>
                  )}
                </div>
              </TableCell>
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(company.url, '_blank');
                  }}
                >
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
