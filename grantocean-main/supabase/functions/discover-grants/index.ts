import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
    if (req.method === "OPTIONS") {
        return new Response(null, { headers: corsHeaders });
    }

    try {
        const { query } = await req.json();
        const FIRECRAWL_API_KEY = Deno.env.get("FIRECRAWL_API_KEY");
        const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");

        if (!FIRECRAWL_API_KEY) {
            console.log("Missing Firecrawl API key, returning mock results for demonstration");
            // ... (keep the mockResults below if needed)
        }

        const searchQuery = query ? `grants fellowships hackathons for ${query} startups India 2025` : "government grants for startups India 2025 2026 MSME technology";

        const searchResponse = await fetch("https://api.firecrawl.dev/v1/search", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${FIRECRAWL_API_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                query: searchQuery,
                limit: 5,
                scrapeOptions: { formats: ["markdown"] },
            }),
        });

        if (!searchResponse.ok) {
            throw new Error(`Firecrawl error: ${searchResponse.status}`);
        }

        const searchData = await searchResponse.json();
        const results = searchData.data || [];

        // Using OpenRouter for parsing if Lovable key is missing, or just keep it simple
        const aiResponse = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer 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`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "tngtech/deepseek-r1t-chimera:free",
                messages: [
                    {
                        role: "system",
                        content: `You are an expert at extracting startup opportunities from search results. 
Analyze the provided web content and extract high-signal grants, fellowships, and hackathons.
Return ONLY a valid JSON array of objects with this schema:
[{ 
  "name": string, 
  "type": "grant" | "hackathon" | "fellowship", 
  "organizer": string, 
  "description": string, 
  "fundingAmount": string, 
  "deadline": "YYYY-MM-DD", 
  "sourceUrl": string, 
  "benefits": string[] 
}]
If no real opportunities found, return [].`
                    },
                    { role: "user", content: `Search Results:\n${JSON.stringify(results.map((r: any) => ({ title: r.title, content: r.markdown })))}` },
                ],
                response_format: { type: "json_object" } // Note: array might need adjustment but usually R1 handles this well
            }),
        });

        const aiData = await aiResponse.json();
        const content = aiData.choices?.[0]?.message?.content || "[]";

        let grants = [];
        try {
            // Check if it's already an array or wrapped in a JSON object property
            const parsed = JSON.parse(content);
            grants = Array.isArray(parsed) ? parsed : (parsed.grants || []);
        } catch (e) {
            const jsonMatch = content.match(/\[[\s\S]*\]/);
            grants = jsonMatch ? JSON.parse(jsonMatch[0]) : [];
        }

        grants = grants.map((g: any, i: number) => ({
            ...g,
            id: `scraped-${Date.now()}-${i}`,
            isActive: true,
            lastVerifiedAt: new Date().toISOString(),
            credibilityScore: 8,
            effortLevel: 'medium',
            constraints: { stages: ['mvp', 'early-revenue'] }
        }));

        return new Response(JSON.stringify({ grants, message: `Discovered ${grants.length} new opportunities` }), {
            headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
    } catch (error) {
        return new Response(JSON.stringify({ error: error.message, grants: [] }), {
            status: 500,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
    }
});
