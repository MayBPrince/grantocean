import { StartupProfile, Opportunity, EligibilityStatus } from '@/types';

export interface AIMatchResult {
    score: number;
    status: EligibilityStatus;
    summary: string;
    reasons: string[];
}

const OPENROUTER_API_KEY = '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';
const MODEL_ID = 'tngtech/deepseek-r1t-chimera:free';

/**
 * Heuristic-based score for immediate UI feedback
 */
export const calculateHeuristicScore = (profile: StartupProfile, opportunity: Opportunity): number => {
    let score = opportunity.credibilityScore || 5;

    // Sector Match
    const matchingSectors = profile.sectors.filter(s =>
        opportunity.constraints.sectors?.includes(s)
    );
    if (matchingSectors.length > 0) score += 2;

    // Stage Match
    if (opportunity.constraints.stages?.includes(profile.stage)) score += 1;

    // Constraint Checks
    if (opportunity.constraints.requiresIncorporation && !profile.isIncorporated) score -= 3;

    return Math.min(10, Math.max(1, score));
};

/**
 * Real AI-powered matching using OpenRouter
 */
export const getAIAnalysis = async (profile: StartupProfile, opportunity: Opportunity): Promise<AIMatchResult> => {
    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
                "Content-Type": "application/json",
                "HTTP-Referer": "https://grantocean.com", // Optional, for OpenRouter rankings
                "X-Title": "Grant Ocean", // Optional, for OpenRouter rankings
            },
            body: JSON.stringify({
                model: MODEL_ID,
                messages: [
                    {
                        role: "system",
                        content: `You are an expert startup consultant specializing in Indian and International grant matching. 
Analyze the compatibility between a startup profile and a funding opportunity.
Return a valid JSON object in this format:
{
  "score": number (1-10),
  "status": "eligible" | "disqualified" | "edge-case",
  "summary": "a 2-3 sentence brief for the founder",
  "reasons": ["reason 1", "reason 2", "reason 3"]
}`
                    },
                    {
                        role: "user",
                        content: `Startup Profile:
- Sectors: ${profile.sectors.join(', ')}
- Stage: ${profile.stage}
- Idea: ${profile.ideaDescription}
- Incorporated: ${profile.isIncorporated}

Opportunity:
- Name: ${opportunity.name}
- Organizer: ${opportunity.organizer}
- Description: ${opportunity.description}
- Constraints: ${JSON.stringify(opportunity.constraints)}`
                    }
                ],
                response_format: { type: "json_object" }
            })
        });

        if (!response.ok) throw new Error(`OpenRouter error: ${response.status}`);

        const data = await response.json();
        const result = JSON.parse(data.choices[0].message.content);

        return {
            score: result.score || calculateHeuristicScore(profile, opportunity),
            status: result.status || 'edge-case',
            summary: result.summary || "AI analysis complete.",
            reasons: result.reasons || []
        };
    } catch (error) {
        console.error("AI Matching failed, falling back to heuristic:", error);
        const score = calculateHeuristicScore(profile, opportunity);
        let status: EligibilityStatus = 'eligible';
        if (score < 4) status = 'disqualified';
        else if (score < 7) status = 'edge-case';

        return {
            score,
            status,
            reasons: ["Heuristic match calculated (AI fallback)"],
            summary: "We found strong structural alignment. Review the detailed benefits to see if it fits your specific roadmap."
        };
    }
};

/**
 * Legacy support for synchronous calls (uses heuristic)
 */
export const calculateAIMatch = (profile: StartupProfile, opportunity: Opportunity): AIMatchResult => {
    const score = calculateHeuristicScore(profile, opportunity);
    let status: EligibilityStatus = 'eligible';
    if (score < 4) status = 'disqualified';
    else if (score < 7) status = 'edge-case';

    return {
        score,
        status,
        reasons: ["Quick structural match"],
        summary: "Heuristic-based initial match. Open full details for deep AI analysis."
    };
};
