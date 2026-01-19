import { useNavigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { useStore } from '@/store/useStore';
import { StartupProfile, Stage, FounderBackground, RevenueRange, SECTORS, INDIAN_STATES } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

export function SettingsPage() {
  const navigate = useNavigate();
  const { profile, updateProfile, clearProfile } = useStore();
  const [formData, setFormData] = useState<Partial<StartupProfile>>(profile || {});

  useEffect(() => {
    if (profile) setFormData(profile);
  }, [profile]);

  if (!profile) {
    navigate('/');
    return null;
  }

  const handleSave = () => {
    updateProfile(formData);
    navigate('/dashboard');
  };

  const handleReset = () => {
    if (confirm('This will delete your profile and all data. Continue?')) {
      clearProfile();
      navigate('/');
    }
  };

  const toggleSector = (sector: string) => {
    setFormData(prev => {
      const sectors = prev.sectors?.includes(sector)
        ? prev.sectors.filter(s => s !== sector)
        : (prev.sectors?.length || 0) < 2
          ? [...(prev.sectors || []), sector]
          : prev.sectors;
      return { ...prev, sectors };
    });
  };

  return (
    <Layout>
      <div className="max-w-2xl mx-auto">
        <Button variant="ghost" onClick={() => navigate('/dashboard')} className="mb-6 -ml-2">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        <h1 className="text-2xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground mb-8">Update your startup profile</p>

        <div className="space-y-8">
          {/* Basic Info */}
          <section>
            <h2 className="font-semibold mb-4">Basic Information</h2>
            <div className="space-y-4">
              <div>
                <Label>Startup Name</Label>
                <Input
                  value={formData.name || ''}
                  onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div>
                <Label className="mb-3 block">Sectors (up to 2)</Label>
                <div className="flex flex-wrap gap-2">
                  {SECTORS.map(sector => (
                    <button
                      key={sector}
                      type="button"
                      onClick={() => toggleSector(sector)}
                      className={cn(
                        "px-3 py-1.5 rounded-md text-sm transition-colors border",
                        formData.sectors?.includes(sector)
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background border-border hover:border-primary/50"
                      )}
                    >
                      {sector}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Stage & Traction */}
          <section>
            <h2 className="font-semibold mb-4">Stage & Traction</h2>
            <div className="space-y-4">
              <div>
                <Label className="mb-3 block">Stage</Label>
                <RadioGroup
                  value={formData.stage}
                  onValueChange={v => setFormData(prev => ({ ...prev, stage: v as Stage }))}
                  className="grid grid-cols-3 gap-2"
                >
                  {['idea', 'mvp', 'early-revenue'].map(stage => (
                    <label
                      key={stage}
                      className={cn(
                        "flex items-center gap-2 p-3 rounded-lg border cursor-pointer text-sm",
                        formData.stage === stage ? "border-primary bg-primary/5" : "border-border"
                      )}
                    >
                      <RadioGroupItem value={stage} />
                      <span className="capitalize">{stage.replace('-', ' ')}</span>
                    </label>
                  ))}
                </RadioGroup>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Revenue Range</Label>
                  <Select
                    value={formData.revenueRange}
                    onValueChange={v => setFormData(prev => ({ ...prev, revenueRange: v as RevenueRange }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">₹0 (Pre-revenue)</SelectItem>
                      <SelectItem value="0-10L">₹0 - ₹10L</SelectItem>
                      <SelectItem value="10-25L">₹10L - ₹25L</SelectItem>
                      <SelectItem value="25-50L">₹25L - ₹50L</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Team Size</Label>
                  <Input
                    type="number"
                    min={1}
                    max={10}
                    value={formData.teamSize || 1}
                    onChange={e => setFormData(prev => ({ ...prev, teamSize: parseInt(e.target.value) || 1 }))}
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Checkbox
                  checked={formData.isIncorporated}
                  onCheckedChange={v => setFormData(prev => ({ ...prev, isIncorporated: v as boolean }))}
                />
                <Label className="cursor-pointer">Incorporated (Pvt Ltd / LLP / OPC)</Label>
              </div>
            </div>
          </section>

          {/* Founder Info */}
          <section>
            <h2 className="font-semibold mb-4">Founder Information</h2>
            <div className="space-y-4">
              <div>
                <Label>Background</Label>
                <Select
                  value={formData.founderBackground}
                  onValueChange={v => setFormData(prev => ({ ...prev, founderBackground: v as FounderBackground }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">Student</SelectItem>
                    <SelectItem value="professional">Professional</SelectItem>
                    <SelectItem value="researcher">Researcher</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>State</Label>
                  <Select
                    value={formData.state}
                    onValueChange={v => setFormData(prev => ({ ...prev, state: v }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {INDIAN_STATES.map(state => (
                        <SelectItem key={state} value={state}>{state}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>City</Label>
                  <Input
                    value={formData.city || ''}
                    onChange={e => setFormData(prev => ({ ...prev, city: e.target.value }))}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Links */}
          <section>
            <h2 className="font-semibold mb-4">Social Proof (Optional)</h2>
            <div className="space-y-4">
              <div>
                <Label>Demo/Product Link</Label>
                <Input
                  value={formData.demoLink || ''}
                  onChange={e => setFormData(prev => ({ ...prev, demoLink: e.target.value }))}
                  placeholder="https://..."
                />
              </div>
              <div>
                <Label>GitHub</Label>
                <Input
                  value={formData.githubLink || ''}
                  onChange={e => setFormData(prev => ({ ...prev, githubLink: e.target.value }))}
                  placeholder="https://github.com/..."
                />
              </div>
              <div>
                <Label>Pitch Deck</Label>
                <Input
                  value={formData.pitchDeckLink || ''}
                  onChange={e => setFormData(prev => ({ ...prev, pitchDeckLink: e.target.value }))}
                  placeholder="https://..."
                />
              </div>
            </div>
          </section>

          {/* Actions */}
          <div className="flex items-center justify-between pt-6 border-t">
            <Button variant="ghost" onClick={handleReset} className="text-destructive">
              <Trash2 className="h-4 w-4 mr-2" />
              Reset Profile
            </Button>
            <Button onClick={handleSave}>Save Changes</Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
