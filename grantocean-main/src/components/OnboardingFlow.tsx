import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '@/store/useStore';
import { StartupProfile, Stage, FounderBackground, RevenueRange, SECTORS, INDIAN_STATES } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Waves, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FormData {
  name: string;
  sectors: string[];
  stage: Stage;
  revenueRange: RevenueRange;
  isIncorporated: boolean;
  founderBackground: FounderBackground;
  state: string;
  city: string;
  teamSize: number;
  demoLink: string;
  githubLink: string;
  pitchDeckLink: string;
  ideaDescription: string;
}

const steps = [
  { id: 1, title: 'Basics', description: 'Tell us about your startup' },
  { id: 2, title: 'Details', description: 'Stage and traction' },
  { id: 3, title: 'Founder', description: 'About you' },
  { id: 4, title: 'Links', description: 'Optional proof' },
];

export function OnboardingFlow() {
  const navigate = useNavigate();
  const { setProfile, setHasCompletedOnboarding } = useStore();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    sectors: [],
    stage: 'idea',
    revenueRange: '0',
    isIncorporated: false,
    founderBackground: 'professional',
    state: '',
    city: '',
    teamSize: 1,
    demoLink: '',
    githubLink: '',
    pitchDeckLink: '',
    ideaDescription: '',
  });

  const updateField = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleSector = (sector: string) => {
    setFormData(prev => {
      const sectors = prev.sectors.includes(sector)
        ? prev.sectors.filter(s => s !== sector)
        : prev.sectors.length < 2
          ? [...prev.sectors, sector]
          : prev.sectors;
      return { ...prev, sectors };
    });
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.name.trim() && formData.sectors.length > 0 && formData.ideaDescription?.trim();
      case 2:
        return formData.stage && formData.revenueRange;
      case 3:
        return formData.founderBackground && formData.state && formData.city;
      case 4:
        return true;
      default:
        return false;
    }
  };

  const handleComplete = () => {
    const profile: StartupProfile = {
      id: crypto.randomUUID(),
      ...formData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setProfile(profile);
    setHasCompletedOnboarding(true);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/3 bg-primary p-12 flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-foreground/10">
              <Waves className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold text-primary-foreground">Grant Ocean</span>
          </div>
          <h1 className="text-3xl font-bold text-primary-foreground mb-4">
            Find your next
            <br />
            non-dilutive funding
          </h1>
          <p className="text-primary-foreground/70 text-lg">
            We match you with grants, hackathons, and fellowships you actually qualify for.
          </p>
        </div>

        <div className="text-primary-foreground/50 text-sm">
          5 minutes to set up • India-focused • 100% non-dilutive
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 p-6 lg:p-12 flex flex-col">
        {/* Progress Steps */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map((step, idx) => (
            <div key={step.id} className="flex items-center">
              <div className={cn(
                "flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-colors",
                currentStep === step.id
                  ? "bg-primary text-primary-foreground"
                  : currentStep > step.id
                    ? "bg-primary/20 text-primary"
                    : "bg-secondary text-muted-foreground"
              )}>
                {step.id}
              </div>
              {idx < steps.length - 1 && (
                <div className={cn(
                  "w-8 h-0.5 mx-2",
                  currentStep > step.id ? "bg-primary/40" : "bg-border"
                )} />
              )}
            </div>
          ))}
        </div>

        {/* Step Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-1">{steps[currentStep - 1].title}</h2>
          <p className="text-muted-foreground">{steps[currentStep - 1].description}</p>
        </div>

        {/* Form Content */}
        <div className="flex-1 max-w-xl">
          {currentStep === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <Label htmlFor="name" className="text-sm font-medium mb-2 block">
                  Startup Name *
                </Label>
                <Input
                  id="name"
                  placeholder="e.g., Acme Technologies"
                  value={formData.name}
                  onChange={e => updateField('name', e.target.value)}
                  className="h-11"
                />
              </div>

              <div>
                <Label className="text-sm font-medium mb-3 block">
                  Sector (choose up to 2) *
                </Label>
                <div className="flex flex-wrap gap-2">
                  {SECTORS.map(sector => (
                    <button
                      key={sector}
                      type="button"
                      onClick={() => toggleSector(sector)}
                      className={cn(
                        "px-3 py-1.5 rounded-md text-sm transition-colors border",
                        formData.sectors.includes(sector)
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background border-border hover:border-primary/50"
                      )}
                    >
                      {sector}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="ideaDescription" className="text-sm font-medium mb-2 block">
                  Describe your startup idea (for AI matching) *
                </Label>
                <textarea
                  id="ideaDescription"
                  placeholder="e.g., We are building an AI-powered platform for rural credit scoring..."
                  value={formData.ideaDescription}
                  onChange={e => updateField('ideaDescription', e.target.value)}
                  className="w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <Label className="text-sm font-medium mb-3 block">Stage *</Label>
                <RadioGroup
                  value={formData.stage}
                  onValueChange={v => updateField('stage', v as Stage)}
                  className="space-y-2"
                >
                  {[
                    { value: 'idea', label: 'Idea Stage', desc: 'Validating the problem' },
                    { value: 'mvp', label: 'MVP', desc: 'Building or testing product' },
                    { value: 'early-revenue', label: 'Early Revenue', desc: 'First paying customers' },
                  ].map(option => (
                    <label
                      key={option.value}
                      className={cn(
                        "flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-colors",
                        formData.stage === option.value
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/30"
                      )}
                    >
                      <RadioGroupItem value={option.value} />
                      <div>
                        <div className="font-medium">{option.label}</div>
                        <div className="text-sm text-muted-foreground">{option.desc}</div>
                      </div>
                    </label>
                  ))}
                </RadioGroup>
              </div>

              <div>
                <Label className="text-sm font-medium mb-3 block">Annual Revenue Range</Label>
                <RadioGroup
                  value={formData.revenueRange}
                  onValueChange={v => updateField('revenueRange', v as RevenueRange)}
                  className="grid grid-cols-2 gap-2"
                >
                  {[
                    { value: '0', label: '₹0 (Pre-revenue)' },
                    { value: '0-10L', label: '₹0 - ₹10L' },
                    { value: '10-25L', label: '₹10L - ₹25L' },
                    { value: '25-50L', label: '₹25L - ₹50L' },
                  ].map(option => (
                    <label
                      key={option.value}
                      className={cn(
                        "flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors text-sm",
                        formData.revenueRange === option.value
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/30"
                      )}
                    >
                      <RadioGroupItem value={option.value} />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </RadioGroup>
              </div>

              <div className="flex items-center gap-3">
                <Checkbox
                  id="incorporated"
                  checked={formData.isIncorporated}
                  onCheckedChange={v => updateField('isIncorporated', v as boolean)}
                />
                <Label htmlFor="incorporated" className="text-sm cursor-pointer">
                  My startup is incorporated (Pvt Ltd / LLP / OPC)
                </Label>
              </div>

              <div>
                <Label htmlFor="teamSize" className="text-sm font-medium mb-2 block">
                  Team Size
                </Label>
                <Input
                  id="teamSize"
                  type="number"
                  min={1}
                  max={10}
                  value={formData.teamSize}
                  onChange={e => updateField('teamSize', parseInt(e.target.value) || 1)}
                  className="h-11 w-32"
                />
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <Label className="text-sm font-medium mb-3 block">Your Background *</Label>
                <RadioGroup
                  value={formData.founderBackground}
                  onValueChange={v => updateField('founderBackground', v as FounderBackground)}
                  className="space-y-2"
                >
                  {[
                    { value: 'student', label: 'Student', desc: 'Currently enrolled or recent graduate' },
                    { value: 'professional', label: 'Professional', desc: 'Working or ex-employee' },
                    { value: 'researcher', label: 'Researcher', desc: 'Academic or R&D background' },
                  ].map(option => (
                    <label
                      key={option.value}
                      className={cn(
                        "flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-colors",
                        formData.founderBackground === option.value
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/30"
                      )}
                    >
                      <RadioGroupItem value={option.value} />
                      <div>
                        <div className="font-medium">{option.label}</div>
                        <div className="text-sm text-muted-foreground">{option.desc}</div>
                      </div>
                    </label>
                  ))}
                </RadioGroup>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium mb-2 block">State *</Label>
                  <Select value={formData.state} onValueChange={v => updateField('state', v)}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {INDIAN_STATES.map(state => (
                        <SelectItem key={state} value={state}>{state}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="city" className="text-sm font-medium mb-2 block">City *</Label>
                  <Input
                    id="city"
                    placeholder="e.g., Bangalore"
                    value={formData.city}
                    onChange={e => updateField('city', e.target.value)}
                    className="h-11"
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-start gap-3 p-4 rounded-lg bg-ocean-50 border border-ocean-100 mb-6">
                <Sparkles className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-sm">Boost your match score</p>
                  <p className="text-sm text-muted-foreground">
                    Adding social proof helps us find better opportunities for you.
                  </p>
                </div>
              </div>

              <div>
                <Label htmlFor="demoLink" className="text-sm font-medium mb-2 block">
                  Demo / Product Link
                </Label>
                <Input
                  id="demoLink"
                  placeholder="https://your-product.com"
                  value={formData.demoLink}
                  onChange={e => updateField('demoLink', e.target.value)}
                  className="h-11"
                />
              </div>

              <div>
                <Label htmlFor="githubLink" className="text-sm font-medium mb-2 block">
                  GitHub Repository
                </Label>
                <Input
                  id="githubLink"
                  placeholder="https://github.com/..."
                  value={formData.githubLink}
                  onChange={e => updateField('githubLink', e.target.value)}
                  className="h-11"
                />
              </div>

              <div>
                <Label htmlFor="pitchDeckLink" className="text-sm font-medium mb-2 block">
                  Pitch Deck Link
                </Label>
                <Input
                  id="pitchDeckLink"
                  placeholder="https://drive.google.com/..."
                  value={formData.pitchDeckLink}
                  onChange={e => updateField('pitchDeckLink', e.target.value)}
                  className="h-11"
                />
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-6 border-t border-border mt-auto">
          {currentStep > 1 ? (
            <Button
              variant="ghost"
              onClick={() => setCurrentStep(prev => prev - 1)}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          ) : (
            <div />
          )}

          {currentStep < 4 ? (
            <Button
              onClick={() => setCurrentStep(prev => prev + 1)}
              disabled={!canProceed()}
            >
              Continue
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          ) : (
            <Button onClick={handleComplete}>
              Find My Opportunities
              <Sparkles className="h-4 w-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
