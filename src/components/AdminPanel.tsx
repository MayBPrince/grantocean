import { useState } from 'react';
import { Layout } from '@/components/Layout';
import { useStore } from '@/store/useStore';
import { Opportunity, OpportunityType, EffortLevel, SECTORS, INDIAN_STATES } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Plus, Pencil, Trash2, Save, X, Calendar, CheckCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

const emptyOpportunity: Partial<Opportunity> = {
  name: '',
  type: 'grant',
  organizer: '',
  description: '',
  constraints: {},
  deadline: '',
  fundingAmount: '',
  benefits: [],
  effortLevel: 'medium',
  credibilityScore: 7,
  sourceUrl: '',
  lastVerifiedAt: new Date().toISOString().split('T')[0],
  isActive: true,
  applicationChecklist: [],
  commonQuestions: [],
  estimatedHours: 10,
};

export function AdminPanel() {
  const { opportunities, addOpportunity, updateOpportunity, deleteOpportunity, isAdmin } = useStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Opportunity>>(emptyOpportunity);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [benefitInput, setBenefitInput] = useState('');
  const [checklistInput, setChecklistInput] = useState('');

  if (!isAdmin) {
    return (
      <Layout>
        <div className="text-center py-20">
          <p className="text-muted-foreground">Access denied. Admin mode required.</p>
        </div>
      </Layout>
    );
  }

  const handleSave = () => {
    if (!formData.name || !formData.organizer) return;

    const opportunity: Opportunity = {
      ...emptyOpportunity,
      ...formData,
      id: editingId || crypto.randomUUID(),
      lastVerifiedAt: new Date().toISOString().split('T')[0],
    } as Opportunity;

    if (editingId) {
      updateOpportunity(editingId, opportunity);
    } else {
      addOpportunity(opportunity);
    }

    setFormData(emptyOpportunity);
    setEditingId(null);
    setIsDialogOpen(false);
  };

  const handleEdit = (opp: Opportunity) => {
    setFormData(opp);
    setEditingId(opp.id);
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this opportunity?')) {
      deleteOpportunity(id);
    }
  };

  const addBenefit = () => {
    if (benefitInput.trim()) {
      setFormData(prev => ({
        ...prev,
        benefits: [...(prev.benefits || []), benefitInput.trim()]
      }));
      setBenefitInput('');
    }
  };

  const removeBenefit = (index: number) => {
    setFormData(prev => ({
      ...prev,
      benefits: prev.benefits?.filter((_, i) => i !== index)
    }));
  };

  const addChecklistItem = () => {
    if (checklistInput.trim()) {
      setFormData(prev => ({
        ...prev,
        applicationChecklist: [...(prev.applicationChecklist || []), checklistInput.trim()]
      }));
      setChecklistInput('');
    }
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Opportunity Admin</h1>
            <p className="text-muted-foreground">Manage funding opportunities database</p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => { setFormData(emptyOpportunity); setEditingId(null); }}>
                <Plus className="h-4 w-4 mr-2" />
                Add Opportunity
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingId ? 'Edit Opportunity' : 'Add New Opportunity'}</DialogTitle>
              </DialogHeader>

              <div className="space-y-6 py-4">
                {/* Basic Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Name *</Label>
                    <Input
                      value={formData.name || ''}
                      onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Opportunity name"
                    />
                  </div>
                  <div>
                    <Label>Organizer *</Label>
                    <Input
                      value={formData.organizer || ''}
                      onChange={e => setFormData(prev => ({ ...prev, organizer: e.target.value }))}
                      placeholder="Organization name"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Type</Label>
                    <Select
                      value={formData.type}
                      onValueChange={(v: OpportunityType) => setFormData(prev => ({ ...prev, type: v }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="grant">Grant</SelectItem>
                        <SelectItem value="hackathon">Hackathon</SelectItem>
                        <SelectItem value="fellowship">Fellowship</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Effort Level</Label>
                    <Select
                      value={formData.effortLevel}
                      onValueChange={(v: EffortLevel) => setFormData(prev => ({ ...prev, effortLevel: v }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low (~4 hrs)</SelectItem>
                        <SelectItem value="medium">Medium (~10 hrs)</SelectItem>
                        <SelectItem value="high">High (~20 hrs)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={formData.description || ''}
                    onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Brief description"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Funding Amount</Label>
                    <Input
                      value={formData.fundingAmount || ''}
                      onChange={e => setFormData(prev => ({ ...prev, fundingAmount: e.target.value }))}
                      placeholder="e.g., Up to ₹50 Lakhs"
                    />
                  </div>
                  <div>
                    <Label>Deadline</Label>
                    <Input
                      type="date"
                      value={formData.deadline || ''}
                      onChange={e => setFormData(prev => ({ ...prev, deadline: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Credibility Score (1-10)</Label>
                    <Input
                      type="number"
                      min={1}
                      max={10}
                      value={formData.credibilityScore || 7}
                      onChange={e => setFormData(prev => ({ ...prev, credibilityScore: parseInt(e.target.value) }))}
                    />
                  </div>
                  <div>
                    <Label>Estimated Hours</Label>
                    <Input
                      type="number"
                      value={formData.estimatedHours || 10}
                      onChange={e => setFormData(prev => ({ ...prev, estimatedHours: parseInt(e.target.value) }))}
                    />
                  </div>
                </div>

                <div>
                  <Label>Source URL</Label>
                  <Input
                    value={formData.sourceUrl || ''}
                    onChange={e => setFormData(prev => ({ ...prev, sourceUrl: e.target.value }))}
                    placeholder="https://..."
                  />
                </div>

                {/* Benefits */}
                <div>
                  <Label>Benefits</Label>
                  <div className="flex gap-2 mb-2">
                    <Input
                      value={benefitInput}
                      onChange={e => setBenefitInput(e.target.value)}
                      placeholder="Add a benefit"
                      onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addBenefit())}
                    />
                    <Button type="button" variant="secondary" onClick={addBenefit}>Add</Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.benefits?.map((b, i) => (
                      <Badge key={i} variant="secondary" className="pr-1">
                        {b}
                        <button onClick={() => removeBenefit(i)} className="ml-1 hover:text-destructive">
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Checklist */}
                <div>
                  <Label>Application Checklist</Label>
                  <div className="flex gap-2 mb-2">
                    <Input
                      value={checklistInput}
                      onChange={e => setChecklistInput(e.target.value)}
                      placeholder="Add checklist item"
                      onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addChecklistItem())}
                    />
                    <Button type="button" variant="secondary" onClick={addChecklistItem}>Add</Button>
                  </div>
                  <ul className="space-y-1 text-sm">
                    {formData.applicationChecklist?.map((item, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span>• {item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-2">
                  <Switch
                    checked={formData.isActive}
                    onCheckedChange={v => setFormData(prev => ({ ...prev, isActive: v }))}
                  />
                  <Label>Active</Label>
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t">
                  <Button variant="ghost" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                  <Button onClick={handleSave}>
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Opportunities Table */}
        <div className="border rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-secondary/50">
              <tr>
                <th className="text-left p-4 font-medium">Name</th>
                <th className="text-left p-4 font-medium">Type</th>
                <th className="text-left p-4 font-medium">Deadline</th>
                <th className="text-left p-4 font-medium">Status</th>
                <th className="text-right p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {opportunities.map(opp => (
                <tr key={opp.id} className="border-t hover:bg-secondary/20">
                  <td className="p-4">
                    <div className="font-medium">{opp.name}</div>
                    <div className="text-sm text-muted-foreground">{opp.organizer}</div>
                  </td>
                  <td className="p-4">
                    <Badge variant="secondary">{opp.type}</Badge>
                  </td>
                  <td className="p-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(opp.deadline).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="p-4">
                    {opp.isActive ? (
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                    ) : (
                      <Badge variant="secondary">Inactive</Badge>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="ghost" onClick={() => handleEdit(opp)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => handleDelete(opp.id)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
