import { EligibilityResult } from '@/types';
import { getDaysUntilDeadline, getDeadlineUrgency } from '@/lib/eligibility';
import { Calendar, Clock, ExternalLink, ChevronRight, Award, Zap, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/store/useStore';
import { cn } from '@/lib/utils';

interface OpportunityCardProps {
  result: EligibilityResult;
  onApply?: () => void;
  onIgnore?: () => void;
  onClick?: () => void;
}

const typeConfig = {
  grant: { label: 'Grant', className: 'ocean-badge-grant' },
  hackathon: { label: 'Hackathon', className: 'ocean-badge-hackathon' },
  fellowship: { label: 'Fellowship', className: 'ocean-badge-fellowship' },
};

const effortConfig = {
  low: { label: '~4 hrs', icon: Zap },
  medium: { label: '~10 hrs', icon: Clock },
  high: { label: '~20 hrs', icon: Clock },
};

export function OpportunityCard({ result, onApply, onIgnore, onClick }: OpportunityCardProps) {
  const { opportunity, matchScore, reasons, status } = result;
  const { addAction } = useStore();
  
  const daysLeft = getDaysUntilDeadline(opportunity.deadline);
  const urgency = getDeadlineUrgency(opportunity.deadline);
  const type = typeConfig[opportunity.type];
  const effort = effortConfig[opportunity.effortLevel];

  const handleApply = () => {
    addAction({
      opportunityId: opportunity.id,
      action: 'applied',
      timestamp: new Date().toISOString(),
    });
    window.open(opportunity.sourceUrl, '_blank');
    onApply?.();
  };

  const handleIgnore = () => {
    addAction({
      opportunityId: opportunity.id,
      action: 'ignored',
      timestamp: new Date().toISOString(),
    });
    onIgnore?.();
  };

  return (
    <div 
      className={cn(
        "ocean-card group cursor-pointer",
        status === 'edge-case' && "border-warning/40 bg-warning/5"
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary" className={type.className}>
              {type.label}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {matchScore}% match
            </Badge>
            {status === 'edge-case' && (
              <Badge variant="outline" className="border-warning text-warning text-xs">
                Review needed
              </Badge>
            )}
          </div>

          {/* Title */}
          <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
            {opportunity.name}
          </h3>
          
          {/* Organizer */}
          <p className="text-sm text-muted-foreground mb-3">
            {opportunity.organizer}
          </p>

          {/* Funding Amount */}
          <div className="flex items-center gap-2 mb-3">
            <Award className="h-4 w-4 text-primary" />
            <span className="font-medium text-primary">{opportunity.fundingAmount}</span>
          </div>

          {/* Why You Qualify */}
          <div className="mb-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
              Why you qualify
            </p>
            <ul className="text-sm space-y-0.5">
              {reasons.slice(0, 2).map((reason, i) => (
                <li key={i} className="text-foreground/80">• {reason}</li>
              ))}
            </ul>
          </div>

          {/* Meta info */}
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <effort.icon className="h-3.5 w-3.5" />
              <span>{effort.label}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              <span>Credibility: {opportunity.credibilityScore}/10</span>
            </div>
          </div>
        </div>

        {/* Right side - Deadline & Actions */}
        <div className="flex flex-col items-end gap-3 shrink-0">
          {/* Deadline */}
          <div className={cn(
            "flex items-center gap-1.5 text-sm font-medium",
            urgency === 'urgent' && "deadline-urgent",
            urgency === 'soon' && "deadline-soon",
            urgency === 'normal' && "deadline-normal"
          )}>
            <Calendar className="h-4 w-4" />
            <span>
              {daysLeft <= 0 ? 'Expired' : `${daysLeft} days left`}
            </span>
          </div>

          {/* Actions */}
          <div className="flex gap-2" onClick={e => e.stopPropagation()}>
            <Button size="sm" variant="ghost" onClick={handleIgnore}>
              Ignore
            </Button>
            <Button size="sm" onClick={handleApply}>
              Apply
              <ExternalLink className="h-3 w-3 ml-1" />
            </Button>
          </div>

          {/* View details hint */}
          <span className="text-xs text-muted-foreground flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            View details <ChevronRight className="h-3 w-3" />
          </span>
        </div>
      </div>
    </div>
  );
}
