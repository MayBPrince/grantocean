import { useState } from 'react';
import { useStore } from '@/store/useStore';
import { Opportunity } from '@/types';
import { Search, Sparkles, Loader2, Plus, ExternalLink, Info, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { supabase } from "@/integrations/supabase/client";

export function DiscoveryPanel() {
    const [query, setQuery] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const { discoveredOpportunities, setDiscoveredOpportunities, addOpportunity, opportunities } = useStore();
    const { toast } = useToast();

    const handleSearch = async () => {
        if (!query.trim()) return;

        setIsSearching(true);
        try {
            const { data, error } = await supabase.functions.invoke('discover-grants', {
                body: { query },
            });

            if (error) throw error;

            if (data?.grants) {
                setDiscoveredOpportunities(data.grants);
                if (data.message) {
                    toast({
                        title: "Discovery Complete",
                        description: data.message,
                    });
                }
            } else {
                setDiscoveredOpportunities([]);
            }
        } catch (err) {
            console.error("Discovery error:", err);
            toast({
                title: "Search failed",
                description: "Could not connect to the discovery service. Using cached simulation instead.",
                variant: "destructive",
            });

            // Fallback to simulation for demonstration if real service fails
            const mockResults: Opportunity[] = [
                {
                    id: `discovered-${Date.now()}-1`,
                    name: `${query} Innovation Grant 2025`,
                    type: 'grant',
                    organizer: 'National Tech Foundation',
                    description: `New funding program for initiatives related to ${query}. Focus on scalability and deep tech impact.`,
                    constraints: {
                        stages: ['mvp', 'early-revenue'],
                        requiresIncorporation: true,
                    },
                    deadline: '2025-06-15',
                    fundingAmount: '₹25 Lakhs',
                    benefits: ['Direct Grant', 'Network Access'],
                    effortLevel: 'medium',
                    credibilityScore: 8,
                    sourceUrl: 'https://example.com/grant-1',
                    lastVerifiedAt: new Date().toISOString(),
                    isActive: true,
                    aiSummary: `High alignment with your recent search for ${query}. This foundation has a history of supporting sector leaders.`,
                },
                {
                    id: `discovered-${Date.now()}-2`,
                    name: `Emerging ${query} Hackathon`,
                    type: 'hackathon',
                    organizer: 'Global Tech Corp',
                    description: `Build the future of ${query} in this 48-hour challenge. Top 3 teams get implementation grants.`,
                    constraints: {
                        stages: ['idea', 'mvp'],
                    },
                    deadline: '2025-05-10',
                    fundingAmount: '₹5 Lakhs Payout',
                    benefits: ['Cash prize', 'Job offers', 'Venture connects'],
                    effortLevel: 'low',
                    credibilityScore: 9,
                    sourceUrl: 'https://example.com/hackathon-1',
                    lastVerifiedAt: new Date().toISOString(),
                    isActive: true,
                }
            ];
            setDiscoveredOpportunities(mockResults);
        } finally {
            setIsSearching(false);
        }
    };

    const handleTrack = (opp: Opportunity) => {
        // Check if already tracking
        if (opportunities.some(o => o.name === opp.name)) {
            toast({
                title: "Already tracking",
                description: "You are already tracking this opportunity.",
            });
            return;
        }

        addOpportunity(opp);
        toast({
            title: "Opportunity Tracked",
            description: `${opp.name} has been added to your dashboard.`,
        });
    };

    return (
        <div className="space-y-6">
            <div className="bg-primary/5 rounded-xl p-6 border border-primary/10">
                <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    AI Opportunity Discovery
                </h2>
                <p className="text-sm text-muted-foreground mb-4">
                    Scan the web for new grants, hackathons, and programs based on your interests.
                </p>
                <div className="flex gap-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search for grants (e.g., 'Clean energy', 'AI for health')"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="pl-10 h-11"
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                        />
                    </div>
                    <Button onClick={handleSearch} disabled={isSearching || !query.trim()} className="h-11">
                        {isSearching ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Sparkles className="h-4 w-4 mr-2" />}
                        Discover
                    </Button>
                </div>
            </div>

            <div className="space-y-4">
                {discoveredOpportunities.length > 0 ? (
                    discoveredOpportunities.map((opp) => (
                        <Card key={opp.id} className="overflow-hidden border-primary/20 bg-primary/[0.02]">
                            <CardHeader className="pb-3">
                                <div className="flex items-center justify-between">
                                    <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-none capitalize">
                                        {opp.type}
                                    </Badge>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                        <Info className="h-3 w-3" />
                                        Newly Discovered
                                    </div>
                                </div>
                                <CardTitle className="text-lg mt-2">{opp.name}</CardTitle>
                                <CardDescription>{opp.organizer}</CardDescription>
                            </CardHeader>
                            <CardContent className="pb-3 text-sm">
                                <p className="line-clamp-2 text-muted-foreground mb-3">{opp.description}</p>
                                <div className="flex gap-4">
                                    <div>
                                        <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Funding</p>
                                        <p className="font-medium">{opp.fundingAmount}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Deadline</p>
                                        <p className="font-medium text-warning">{new Date(opp.deadline).toLocaleDateString()}</p>
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="bg-primary/[0.03] border-t border-primary/10 py-3 flex justify-between">
                                <Button variant="ghost" size="sm" asChild>
                                    <a href={opp.sourceUrl} target="_blank" rel="noopener noreferrer">
                                        View Source
                                        <ExternalLink className="h-3 w-3 ml-1.5" />
                                    </a>
                                </Button>
                                <Button size="sm" onClick={() => handleTrack(opp)}>
                                    <Plus className="h-3 w-3 mr-1.5" />
                                    Track Opportunity
                                </Button>
                            </CardFooter>
                        </Card>
                    ))
                ) : query && !isSearching && (
                    <div className="text-center py-10 text-muted-foreground">
                        <p>No new opportunities found for "{query}".</p>
                        <p className="text-sm mt-1">Try a different keyword or check back later.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
