import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { OpportunityCard } from '@/components/OpportunityCard';
import { useStore } from '@/store/useStore';
import { checkEligibility, rankOpportunities, getDaysUntilDeadline } from '@/lib/eligibility';
import { EligibilityResult } from '@/types';
import { Sparkles, Clock, Calendar, ChevronDown, ChevronUp, Settings, Search } from 'lucide-react';
import { DiscoveryPanel } from '@/components/DiscoveryPanel';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function Dashboard() {
  const navigate = useNavigate();
  const { profile, opportunities, actions } = useStore();
  const [showIgnored, setShowIgnored] = useState(false);

  const eligibilityResults = useMemo(() => {
    if (!profile) return [];
    return opportunities
      .filter(o => o.isActive)
      .map(opp => checkEligibility(profile, opp));
  }, [profile, opportunities]);

  const rankedOpportunities = useMemo(() => {
    return rankOpportunities(eligibilityResults);
  }, [eligibilityResults]);

  const ignoredOpportunities = useMemo(() => {
    const ignoredIds = actions
      .filter(a => a.action === 'ignored')
      .map(a => a.opportunityId);
    return eligibilityResults.filter(r =>
      ignoredIds.includes(r.opportunity.id) &&
      (r.status === 'eligible' || r.status === 'edge-case')
    );
  }, [eligibilityResults, actions]);

  const upcomingOpportunities = useMemo(() => {
    return eligibilityResults
      .filter(r => {
        const days = getDaysUntilDeadline(r.opportunity.deadline);
        return days > 30 && days <= 60 && (r.status === 'eligible' || r.status === 'edge-case');
      })
      .slice(0, 3);
  }, [eligibilityResults]);

  const activeResults = rankedOpportunities.filter(r =>
    !actions.some(a => a.opportunityId === r.opportunity.id && a.action === 'ignored')
  );

  if (!profile) {
    navigate('/');
    return null;
  }

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Grant Ocean</h1>
            <p className="text-muted-foreground">
              Personalized funding for your mission.
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate('/settings')}>
            <Settings className="h-4 w-4 mr-1" />
            Edit Profile
          </Button>
        </div>

        <Tabs defaultValue="matching" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 h-12 p-1 bg-muted/50">
            <TabsTrigger value="matching" className="data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <Sparkles className="h-4 w-4 mr-2" />
              For You
            </TabsTrigger>
            <TabsTrigger value="discovery" className="data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <Search className="h-4 w-4 mr-2" />
              Discover
            </TabsTrigger>
          </TabsList>

          <TabsContent value="matching" className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Stats Bar */}
            <div className="flex gap-4 p-4 rounded-lg bg-card border border-border">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">{activeResults.length} eligible</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-warning" />
                <span className="text-sm">
                  {activeResults.filter(r => getDaysUntilDeadline(r.opportunity.deadline) <= 14).length} urgent
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {upcomingOpportunities.length} upcoming
                </span>
              </div>
            </div>

            {/* This Month's Opportunities */}
            <section className="mb-10">
              <h2 className="text-lg font-semibold mb-4">This Month</h2>
              {activeResults.length > 0 ? (
                <div className="space-y-4">
                  {activeResults.map(result => (
                    <OpportunityCard
                      key={result.opportunity.id}
                      result={result}
                      onClick={() => navigate(`/opportunity/${result.opportunity.id}`)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 rounded-lg border border-dashed border-border">
                  <p className="text-muted-foreground">No new opportunities this month.</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Check back soon or update your profile to match more opportunities.
                  </p>
                </div>
              )}
            </section>
          </TabsContent>

          <TabsContent value="discovery" className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <DiscoveryPanel />
          </TabsContent>
        </Tabs>

        {/* Ignored */}
        {ignoredOpportunities.length > 0 && (
          <section className="mb-10">
            <button
              onClick={() => setShowIgnored(!showIgnored)}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
            >
              {showIgnored ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              <span>Ignored ({ignoredOpportunities.length})</span>
            </button>
            {showIgnored && (
              <div className="space-y-4 opacity-60">
                {ignoredOpportunities.map(result => (
                  <OpportunityCard
                    key={result.opportunity.id}
                    result={result}
                    onClick={() => navigate(`/opportunity/${result.opportunity.id}`)}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Upcoming */}
        {upcomingOpportunities.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold mb-4">Coming Up (Next 30-60 Days)</h2>
            <div className="space-y-3">
              {upcomingOpportunities.map(result => (
                <div
                  key={result.opportunity.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 border border-border/50"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="text-xs">
                        {result.opportunity.type}
                      </Badge>
                      <span className="font-medium">{result.opportunity.name}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{result.opportunity.organizer}</p>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {getDaysUntilDeadline(result.opportunity.deadline)} days
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
}
