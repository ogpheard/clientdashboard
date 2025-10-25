'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import type { ProcessedCompany } from '@/lib/types';
import {
  Building2,
  MapPin,
  Phone,
  Globe,
  Star,
  TrendingUp,
  ExternalLink,
  Copy,
  Check,
} from 'lucide-react';
import { useState } from 'react';

interface CompanyDetailDialogProps {
  company: ProcessedCompany | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CompanyDetailDialog({ company, open, onOpenChange }: CompanyDetailDialogProps) {
  const [copied, setCopied] = useState<string | null>(null);

  if (!company) return null;

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopied(field);
    setTimeout(() => setCopied(null), 2000);
  };

  const getWebsiteStatusInfo = () => {
    switch (company.websiteStatus) {
      case 'no-website':
        return {
          badge: <Badge variant="destructive">No Website</Badge>,
          description: 'This company does not have a website listed.',
          recommendation: 'HIGH PRIORITY - Strong opportunity for web design services.',
        };
      case 'social-media-only':
        return {
          badge: <Badge variant="secondary">Social Media Only</Badge>,
          description: 'This company only has social media presence.',
          recommendation: 'GOOD OPPORTUNITY - Could benefit from a professional website.',
        };
      case 'booking-platform':
        return {
          badge: <Badge variant="outline">Booking Platform</Badge>,
          description: 'Uses a third-party booking platform.',
          recommendation: 'MODERATE OPPORTUNITY - May want a custom website for branding.',
        };
      case 'has-website':
        return {
          badge: <Badge>Has Website</Badge>,
          description: 'This company has a website.',
          recommendation: 'Check if the website needs modernization or redesign.',
        };
    }
  };

  const statusInfo = getWebsiteStatusInfo();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">{company.title}</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Business Type */}
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">{company.categoryName}</span>
          </div>

          {/* Opportunity Score */}
          <div className="bg-muted/50 p-4 rounded-lg space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                <span className="font-semibold">Opportunity Score</span>
              </div>
              <div className="text-3xl font-bold">{company.opportunityScore}/100</div>
            </div>
            <div className="flex gap-2">
              {statusInfo.badge}
              {company.opportunityLevel === 'high' && (
                <Badge variant="destructive">High Opportunity</Badge>
              )}
              {company.opportunityLevel === 'medium' && (
                <Badge variant="secondary">Medium Opportunity</Badge>
              )}
              {company.opportunityLevel === 'low' && (
                <Badge variant="outline">Low Opportunity</Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">{statusInfo.description}</p>
            <p className="text-sm font-medium">{statusInfo.recommendation}</p>
          </div>

          <Separator />

          {/* Contact Information */}
          <div className="space-y-3">
            <h3 className="font-semibold">Contact Information</h3>

            {company.phone && (
              <div className="flex items-center justify-between bg-muted/30 p-3 rounded">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span className="text-sm">{company.phone}</span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(company.phone!, 'phone')}
                >
                  {copied === 'phone' ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            )}

            {company.website && (
              <div className="flex items-center justify-between bg-muted/30 p-3 rounded">
                <div className="flex items-center gap-2 flex-1 min-w-0">
                  <Globe className="h-4 w-4 flex-shrink-0" />
                  <span className="text-sm truncate">{company.website}</span>
                </div>
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(company.website!, 'website')}
                  >
                    {copied === 'website' ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => window.open(company.website!, '_blank')}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {(company.street || company.city) && (
              <div className="flex items-center justify-between bg-muted/30 p-3 rounded">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <div className="text-sm">
                    {company.street && <div>{company.street}</div>}
                    <div>
                      {company.city}
                      {company.state && `, ${company.state}`}
                      {company.countryCode && ` (${company.countryCode})`}
                    </div>
                  </div>
                </div>
                {company.street && company.city && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      copyToClipboard(
                        `${company.street}, ${company.city}`,
                        'address'
                      )
                    }
                  >
                    {copied === 'address' ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                )}
              </div>
            )}
          </div>

          <Separator />

          {/* Reviews */}
          <div className="space-y-3">
            <h3 className="font-semibold">Reviews & Rating</h3>
            {company.totalScore ? (
              <div className="flex items-center gap-4 bg-muted/30 p-3 rounded">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-2xl font-bold">{company.totalScore.toFixed(1)}</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  Based on {company.reviewsCount} review{company.reviewsCount !== 1 ? 's' : ''}
                </div>
              </div>
            ) : (
              <div className="text-sm text-muted-foreground bg-muted/30 p-3 rounded">
                No reviews yet
              </div>
            )}
          </div>

          <Separator />

          {/* Actions */}
          <div className="flex gap-2">
            <Button
              className="flex-1"
              onClick={() => window.open(company.url, '_blank')}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              View on Google Maps
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
