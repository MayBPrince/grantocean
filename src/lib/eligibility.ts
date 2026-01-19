import { StartupProfile, Opportunity, EligibilityResult, EligibilityStatus } from '@/types';

const REVENUE_ORDER = ['0', '0-10L', '10-25L', '25-50L'] as const;

function compareRevenue(startup: string, max: string | undefined): boolean {
  if (!max) return true;
  const startupIdx = REVENUE_ORDER.indexOf(startup as any);
  const maxIdx = REVENUE_ORDER.indexOf(max as any);
  return startupIdx <= maxIdx;
}

export function checkEligibility(
  profile: StartupProfile,
  opportunity: Opportunity
): EligibilityResult {
  const reasons: string[] = [];
  let disqualificationReason: string | undefined;
  let matchScore = 50; // Base score

  const { constraints } = opportunity;

  // Check sector match
  if (constraints.sectors && constraints.sectors.length > 0) {
    const sectorMatch = profile.sectors.some(s => constraints.sectors?.includes(s));
    if (sectorMatch) {
      reasons.push(`Your ${profile.sectors[0]} focus aligns with this opportunity`);
      matchScore += 15;
    } else {
      disqualificationReason = 'Sector mismatch';
      return {
        status: 'disqualified',
        opportunity,
        matchScore: 0,
        reasons: [],
        disqualificationReason
      };
    }
  } else {
    reasons.push('Open to all sectors');
    matchScore += 5;
  }

  // Check stage match
  if (constraints.stages && constraints.stages.length > 0) {
    if (constraints.stages.includes(profile.stage)) {
      reasons.push(`Perfect for ${profile.stage} stage startups`);
      matchScore += 15;
    } else {
      disqualificationReason = 'Stage requirements not met';
      return {
        status: 'disqualified',
        opportunity,
        matchScore: 0,
        reasons: [],
        disqualificationReason
      };
    }
  }

  // Check revenue
  if (constraints.maxRevenue) {
    if (compareRevenue(profile.revenueRange, constraints.maxRevenue)) {
      reasons.push('Revenue within eligible range');
      matchScore += 10;
    } else {
      disqualificationReason = 'Revenue exceeds maximum limit';
      return {
        status: 'disqualified',
        opportunity,
        matchScore: 0,
        reasons: [],
        disqualificationReason
      };
    }
  }

  // Check incorporation
  if (constraints.requiresIncorporation && !profile.isIncorporated) {
    // This could be an edge case - they might incorporate before deadline
    if (getDaysUntilDeadline(opportunity.deadline) > 30) {
      reasons.push('Incorporation required (30+ days to deadline)');
      matchScore -= 10;
      return {
        status: 'edge-case',
        opportunity,
        matchScore,
        reasons,
        disqualificationReason: 'Incorporation required - you have time to incorporate before deadline'
      };
    }
    disqualificationReason = 'Incorporation required';
    return {
      status: 'disqualified',
      opportunity,
      matchScore: 0,
      reasons: [],
      disqualificationReason
    };
  }

  // Check founder background
  if (constraints.founderBackgrounds && constraints.founderBackgrounds.length > 0) {
    if (constraints.founderBackgrounds.includes(profile.founderBackground)) {
      reasons.push(`Designed for ${profile.founderBackground} founders`);
      matchScore += 10;
    } else {
      disqualificationReason = 'Founder background requirements not met';
      return {
        status: 'disqualified',
        opportunity,
        matchScore: 0,
        reasons: [],
        disqualificationReason
      };
    }
  }

  // Check state
  if (constraints.states && constraints.states.length > 0) {
    if (constraints.states.includes(profile.state)) {
      reasons.push(`Available for startups in ${profile.state}`);
      matchScore += 15;
    } else {
      disqualificationReason = 'Geographic restrictions';
      return {
        status: 'disqualified',
        opportunity,
        matchScore: 0,
        reasons: [],
        disqualificationReason
      };
    }
  }

  // Check team size
  if (constraints.minTeamSize && profile.teamSize < constraints.minTeamSize) {
    disqualificationReason = `Minimum team size of ${constraints.minTeamSize} required`;
    return {
      status: 'disqualified',
      opportunity,
      matchScore: 0,
      reasons: [],
      disqualificationReason
    };
  }

  if (constraints.maxTeamSize && profile.teamSize > constraints.maxTeamSize) {
    disqualificationReason = `Maximum team size of ${constraints.maxTeamSize} exceeded`;
    return {
      status: 'disqualified',
      opportunity,
      matchScore: 0,
      reasons: [],
      disqualificationReason
    };
    }

  // Bonus for credibility
  if (opportunity.credibilityScore >= 8) {
    reasons.push('High payout reliability');
    matchScore += 10;
  }

  // Bonus for low effort
  if (opportunity.effortLevel === 'low') {
    reasons.push('Quick application process');
    matchScore += 5;
  }

  // Cap score at 100
  matchScore = Math.min(100, matchScore);

  return {
    status: 'eligible',
    opportunity,
    matchScore,
    reasons
  };
}

export function getDaysUntilDeadline(deadline: string): number {
  const deadlineDate = new Date(deadline);
  const today = new Date();
  const diffTime = deadlineDate.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

export function getDeadlineUrgency(deadline: string): 'urgent' | 'soon' | 'normal' {
  const days = getDaysUntilDeadline(deadline);
  if (days <= 7) return 'urgent';
  if (days <= 14) return 'soon';
  return 'normal';
}

export function rankOpportunities(results: EligibilityResult[]): EligibilityResult[] {
  return results
    .filter(r => r.status === 'eligible' || r.status === 'edge-case')
    .sort((a, b) => {
      // Prioritize by urgency, then by match score
      const daysA = getDaysUntilDeadline(a.opportunity.deadline);
      const daysB = getDaysUntilDeadline(b.opportunity.deadline);
      
      // Urgent deadlines first (within 14 days)
      if (daysA <= 14 && daysB > 14) return -1;
      if (daysB <= 14 && daysA > 14) return 1;
      
      // Then by match score
      return b.matchScore - a.matchScore;
    })
    .slice(0, 5); // Max 5 opportunities
}
