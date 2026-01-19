import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle2, ChevronRight, Sparkles, Globe, Shield, Zap, Info, Loader2 } from 'lucide-react';
import { startPayment } from '@/lib/cashfree';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

export function LandingPage() {
    const navigate = useNavigate();
    const { toast } = useToast();
    const [isPaying, setIsPaying] = useState(false);

    const handleUpgrade = async () => {
        setIsPaying(true);
        try {
            await startPayment(499);
        } catch (error) {
            toast({
                title: "Payment Error",
                description: "Could not initialize checkout. Please try again later.",
                variant: "destructive",
            });
            setIsPaying(false);
        }
    };

    return (
        <div className="min-h-screen bg-white text-[#37352f] font-sans selection:bg-[#cceaff]">
            {/* Navigation */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-sm border-b border-[#e9e9e7] px-4 md:px-12 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-lg">
                    <div className="w-6 h-6 bg-black rounded-md flex items-center justify-center text-white text-xs">GO</div>
                    Grant Ocean
                </div>
                <div className="flex items-center gap-4 text-sm font-medium">
                    <button className="hover:bg-[#efefed] px-3 py-1.5 rounded transition-colors">Solutions</button>
                    <button className="hover:bg-[#efefed] px-3 py-1.5 rounded transition-colors hidden md:block">Pricing</button>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => navigate('/onboarding')}
                        className="text-sm font-semibold hover:bg-[#efefed]"
                    >
                        Log in
                    </Button>
                    <Button
                        size="sm"
                        onClick={() => navigate('/onboarding')}
                        className="bg-black text-white hover:bg-[#23211e] h-8 px-4 text-sm font-semibold"
                    >
                        Get Grant Ocean free
                    </Button>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
                    Find your next grant <br className="hidden md:block" /> with AI precision.
                </h1>
                <p className="text-xl text-[#37352f]/70 mb-10 max-w-2xl mx-auto font-medium">
                    The all-in-one workspace for Indian founders to discover, track, and win non-dilutive funding. Now powered by DeepSeek AI.
                </p>
                <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                    <Button
                        size="lg"
                        onClick={handleUpgrade}
                        disabled={isPaying}
                        className="bg-black text-white hover:bg-[#23211e] h-12 px-8 text-base font-bold w-full md:w-auto"
                    >
                        {isPaying ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : "Secure your spot now"}
                        <ChevronRight className="h-5 w-5 ml-2" />
                    </Button>
                </div>
                <div className="mt-16 border rounded-xl shadow-2xl overflow-hidden border-[#e9e9e7]">
                    <img
                        src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426"
                        alt="Dashboard Preview"
                        className="w-full h-auto grayscale-[0.2]"
                    />
                </div>
            </section>

            {/* Features */}
            <section className="max-w-5xl mx-auto px-6 py-24 grid md:grid-cols-3 gap-12">
                <div className="space-y-4 text-center md:text-left">
                    <div className="w-12 h-12 bg-[#f1f1ef] rounded-lg flex items-center justify-center mx-auto md:mx-0">
                        <Sparkles className="w-6 h-6 text-black" />
                    </div>
                    <h3 className="text-xl font-bold">AI-Powered Matching</h3>
                    <p className="text-[#37352f]/70 leading-relaxed font-medium">
                        Forget generic filters. Our proprietary AI reads your startup pitch and matches you with specific grants where you have the highest bridge.
                    </p>
                </div>
                <div className="space-y-4 text-center md:text-left">
                    <div className="w-12 h-12 bg-[#f1f1ef] rounded-lg flex items-center justify-center mx-auto md:mx-0">
                        <Globe className="w-6 h-6 text-black" />
                    </div>
                    <h3 className="text-xl font-bold">50+ Managed Sources</h3>
                    <p className="text-[#37352f]/70 leading-relaxed font-medium">
                        MeitY, NVIDIA, Startup India, and state-specific grants. We index the highest signal opportunities every week.
                    </p>
                </div>
                <div className="space-y-4 text-center md:text-left">
                    <div className="w-12 h-12 bg-[#f1f1ef] rounded-lg flex items-center justify-center mx-auto md:mx-0">
                        <Zap className="w-6 h-6 text-black" />
                    </div>
                    <h3 className="text-xl font-bold">Auto-Discovery</h3>
                    <p className="text-[#37352f]/70 leading-relaxed font-medium">
                        Let our web-scrapers find niche hackathons and fellowships across the web so you never miss a deadline.
                    </p>
                </div>
            </section>

            {/* Pricing Section */}
            <section className="bg-[#f7f7f5] py-24 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="mb-16">
                        <h2 className="text-4xl font-bold mb-4">Pricing that respects your time</h2>
                        <p className="text-lg text-[#37352f]/70 font-medium">A single, straightforward plan for serious founders.</p>
                    </div>

                    <div className="max-w-lg mx-auto">
                        {/* Pro Plan Only */}
                        <div className="bg-white p-8 md:p-12 rounded-xl border-2 border-black relative shadow-2xl">
                            <div className="absolute top-0 right-0 bg-black text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg">FULL ACCESS</div>
                            <h3 className="text-3xl font-bold mb-2">Pro Membership</h3>
                            <p className="text-base text-[#37352f]/60 mb-8">Access the complete Grant Ocean database & GO Grant program.</p>
                            <div className="text-5xl font-bold mb-10 text-black">₹499 <span className="text-lg font-normal text-[#37352f]/60">/month</span></div>
                            <ul className="space-y-5 mb-10 text-left">
                                <li className="flex items-center gap-3 text-base font-semibold">
                                    <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center shrink-0">
                                        <CheckCircle2 className="h-4 w-4 text-white" />
                                    </div>
                                    Personalized AI Match Briefs
                                </li>
                                <li className="flex items-center gap-3 text-base font-semibold">
                                    <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center shrink-0">
                                        <CheckCircle2 className="h-4 w-4 text-white" />
                                    </div>
                                    Exclusive access to Grant Ocean Grant (₹50k-5L)
                                </li>
                                <li className="flex items-center gap-3 text-base font-semibold">
                                    <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center shrink-0">
                                        <CheckCircle2 className="h-4 w-4 text-white" />
                                    </div>
                                    Unlimited Tracked Opportunities
                                </li>
                                <li className="flex items-center gap-3 text-base font-semibold">
                                    <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center shrink-0">
                                        <CheckCircle2 className="h-4 w-4 text-white" />
                                    </div>
                                    Real-time Discovery Alerts
                                </li>
                                <li className="flex items-center gap-3 text-base font-semibold">
                                    <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center shrink-0">
                                        <CheckCircle2 className="h-4 w-4 text-white" />
                                    </div>
                                    Curated Match Scoring Logic
                                </li>
                            </ul>
                            <Button
                                size="lg"
                                className="w-full bg-black text-white hover:bg-[#23211e] h-14 text-lg font-bold shadow-xl"
                                onClick={handleUpgrade}
                                disabled={isPaying}
                            >
                                {isPaying ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : "Start Winning Grants"}
                            </Button>
                            <p className="mt-4 text-xs text-[#37352f]/50">No free trials. No noise. Only high-signal opportunities.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="py-32 px-6 text-center border-t border-[#e9e9e7]">
                <h2 className="text-5xl font-bold mb-8">Join 1,000+ Indian founders.</h2>
                <p className="text-xl text-[#37352f]/70 mb-10 max-w-xl mx-auto font-medium">
                    Start identifying non-dilutive capital for your mission today.
                </p>
                <Button
                    size="lg"
                    onClick={handleUpgrade}
                    disabled={isPaying}
                    className="bg-black text-white hover:bg-[#23211e] h-12 px-10 text-base font-bold"
                >
                    {isPaying ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : "Subscribe to Grant Ocean"}
                </Button>
            </section>

            {/* Footer */}
            <footer className="py-12 px-6 border-t border-[#e9e9e7] bg-white">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2 font-bold opacity-50">
                        <div className="w-6 h-6 bg-black rounded-md flex items-center justify-center text-white text-[10px]">GO</div>
                        Grant Ocean
                    </div>
                    <div className="flex gap-8 text-sm text-[#37352f]/50 font-medium">
                        <a href="#" className="hover:text-black transition-colors">Twitter</a>
                        <a href="#" className="hover:text-black transition-colors">LinkedIn</a>
                        <a href="#" className="hover:text-black transition-colors">Terms</a>
                        <a href="#" className="hover:text-black transition-colors">Privacy</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
