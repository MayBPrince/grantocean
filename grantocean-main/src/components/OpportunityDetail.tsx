import { useParams, useNavigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { useStore } from '@/store/useStore';
import { checkEligibility, getDaysUntilDeadline, getDeadlineUrgency } from '@/lib/eligibility';
import { calculateAIMatch, getAIAnalysis, AIMatchResult } from '@/lib/ai-matcher';
import { ArrowLeft, Calendar, Clock, ExternalLink, Award, CheckCircle2, HelpCircle, AlertTriangle, Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

export function OpportunityDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { profile, opportunities, addAction } = useStore();

  const opportunity = opportunities.find(o => o.id === id);
  const [aiResult, setAiResult] = useState<AIMatchResult | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(true);

  useEffect(() => {
    if (opportunity && profile) {
      // Set initial heuristic match
      setAiResult(calculateAIMatch(profile, opportunity));

      // Fetch deep AI analysis
      const fetchAiAnalysis = async () => {
        setIsAiLoading(true);
        const result = await getAIAnalysis(profile, opportunity);
        setAiResult(result);
        setIsAiLoading(false);
      };

      fetchAiAnalysis();
    }
  }, [id, profile, opportunity]);

  if (!opportunity || !profile || !aiResult) {
    return (
      <Layout>
        <div className="text-center py-20">
          <p className="text-muted-foreground">Opportunity not found or loading...</p>
          <Button variant="ghost" onClick={() => navigate('/dashboard')} className="mt-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </Layout>
    );
  }

  const result = checkEligibility(profile, opportunity);
  const daysLeft = getDaysUntilDeadline(opportunity.deadline);
  const urgency = getDeadlineUrgency(opportunity.deadline);

  const handleApply = () => {
    addAction({
      opportunityId: opportunity.id,
      action: 'applied',
      timestamp: new Date().toISOString(),
    });
    window.open(opportunity.sourceUrl, '_blank');
  };

  const typeConfig = {
    grant: { label: 'Grant', className: 'ocean-badge-grant' },
    hackathon: { label: 'Hackathon', className: 'ocean-badge-hackathon' },
    fellowship: { label: 'Fellowship', className: 'ocean-badge-fellowship' },
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate('/dashboard')}
          className="mb-6 -ml-2"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Badge variant="secondary" className={typeConfig[opportunity.type].className}>
              {typeConfig[opportunity.type].label}
            </Badge>
            <Badge variant="outline">{aiResult.score * 10}% AI match</Badge>
            {aiResult.status === 'edge-case' && (
              <Badge variant="outline" className="border-warning text-warning">
                Review needed
              </Badge>
            )}
          </div>
          <h1 className="text-3xl font-bold mb-2">{opportunity.name}</h1>
          <p className="text-lg text-muted-foreground">{opportunity.organizer}</p>
        </div>

        {/* Key Info Cards */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="p-4 rounded-lg bg-card border border-border">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Award className="h-4 w-4" />
              <span className="text-sm">Funding</span>
            </div>
            <p className="font-semibold text-primary">{opportunity.fundingAmount}</p>
          </div>
          <div className="p-4 rounded-lg bg-card border border-border">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Calendar className="h-4 w-4" />
              <span className="text-sm">Deadline</span>
            </div>
            <p className={cn(
              "font-semibold",
              urgency === 'urgent' && "text-destructive",
              urgency === 'soon' && "text-warning",
            )}>
              {daysLeft <= 0 ? 'Expired' : `${daysLeft} days left`}
            </p>
          </div>
          <div className="p-4 rounded-lg bg-card border border-border">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Clock className="h-4 w-4" />
              <span className="text-sm">Time to Apply</span>
            </div>
            <p className="font-semibold">~{opportunity.estimatedHours || '8'} hours</p>
          </div>
        </div>

        {/* AI Brief Section */}
        <section className="mb-8 p-6 rounded-xl bg-primary/5 border border-primary/10 relative overflow-hidden min-h-[150px]">
          <div className="absolute top-0 right-0 p-3 opacity-10">
            <Sparkles className="h-20 w-20 text-primary" />
          </div>
          <h2 className="font-semibold text-lg mb-3 flex items-center gap-2 text-primary">
            <Sparkles className="h-5 w-5" />
            AI Match Brief
            {isAiLoading && <Loader2 className="h-3 w-3 animate-spin ml-1" />}
          </h2>
          {isAiLoading ? (
            <div className="flex flex-col gap-3 py-2">
              <div className="h-4 w-3/4 bg-primary/10 animate-pulse rounded" />
              <div className="h-4 w-1/2 bg-primary/10 animate-pulse rounded" />
              <div className="h-4 w-2/3 bg-primary/10 animate-pulse rounded" />
            </div>
          ) : (
            <>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {aiResult.summary}
              </p>
              <div className="space-y-2">
                {aiResult.reasons.map((reason, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-1 shrink-0" />
                    <span>{reason}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>

        {/* Why You Qualify */}
        <section className="mb-8 p-6 rounded-lg bg-green-50 border border-green-200">
          <h2 className="font-semibold text-lg mb-3 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            Why You Qualify
          </h2>
          <ul className="space-y-2">
            {result.reasons.map((reason, i) => (
              <li key={i} className="flex items-start gap-2 text-green-800">
                <span className="text-green-600 mt-1">•</span>
                {reason}
              </li>
            ))}
          </ul>
        </section>

        {/* Edge Case Warning */}
        {result.status === 'edge-case' && result.disqualificationReason && (
          <section className="mb-8 p-6 rounded-lg bg-amber-50 border border-amber-200">
            <h2 className="font-semibold text-lg mb-2 flex items-center gap-2 text-amber-800">
              <AlertTriangle className="h-5 w-5" />
              Review Needed
            </h2>
            <p className="text-amber-700">{result.disqualificationReason}</p>
          </section>
        )}

        {/* Description */}
        <section className="mb-8">
          <h2 className="font-semibold text-lg mb-3">About</h2>
          <p className="text-muted-foreground leading-relaxed">{opportunity.description}</p>
        </section>

        {/* Benefits */}
        <section className="mb-8">
          <h2 className="font-semibold text-lg mb-3">What You Get</h2>
          <ul className="space-y-2">
            {opportunity.benefits.map((benefit, i) => (
              <li key={i} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                {benefit}
              </li>
            ))}
          </ul>
        </section>

        {/* Application Checklist */}
        {opportunity.applicationChecklist && opportunity.applicationChecklist.length > 0 && (
          <section className="mb-8">
            <h2 className="font-semibold text-lg mb-3">Application Checklist</h2>
            <div className="space-y-2">
              {opportunity.applicationChecklist.map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/30">
                  <div className="w-5 h-5 rounded border-2 border-border" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Common Questions */}
        {opportunity.commonQuestions && opportunity.commonQuestions.length > 0 && (
          <section className="mb-8">
            <h2 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <HelpCircle className="h-5 w-5" />
              Common Questions
            </h2>
            <ul className="space-y-2 text-muted-foreground">
              {opportunity.commonQuestions.map((q, i) => (
                <li key={i}>• {q}</li>
              ))}
            </ul>
          </section>
        )}

        {/* CTA */}
        <div className="sticky bottom-6 flex justify-center">
          <Button size="lg" onClick={handleApply} className="shadow-lg">
            Apply Now
            <ExternalLink className="h-4 w-4 ml-2" />
          </Button>
        </div>

        {/* Last Verified */}
        <p className="text-center text-xs text-muted-foreground mt-8">
          Last verified: {new Date(opportunity.lastVerifiedAt).toLocaleDateString()}
        </p>
      </div>
    </Layout>
  );
}
