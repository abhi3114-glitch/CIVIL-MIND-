import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { MessageSquare, Loader2, Plus, X } from 'lucide-react';
import { toast } from 'sonner';
import { analyzeArgument } from '@/lib/groq';
import type { ArgumentStance, Argument } from '@/lib/types';

interface AddArgumentDialogProps {
  caseId: string;
  onAddArgument: (argumentData: Argument) => void;
  triggerButton?: React.ReactNode;
}

export function AddArgumentDialog({ caseId, onAddArgument, triggerButton }: AddArgumentDialogProps) {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    author: '',
    stance: 'neutral' as ArgumentStance,
    claim: '',
    evidence: '',
    sources: [{ title: '', url: '', quality: 'medium' as const }]
  });

  const addSource = () => {
    setFormData({
      ...formData,
      sources: [...formData.sources, { title: '', url: '', quality: 'medium' as const }]
    });
  };

  const removeSource = (index: number) => {
    setFormData({
      ...formData,
      sources: formData.sources.filter((_, i) => i !== index)
    });
  };

  const updateSource = (index: number, field: string, value: string) => {
    const newSources = [...formData.sources];
    newSources[index] = { ...newSources[index], [field]: value };
    setFormData({ ...formData, sources: newSources });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.author.trim() || !formData.claim.trim() || !formData.evidence.trim()) {
      toast.error('Please fill in all required fields');
      return;
    }

    const validSources = formData.sources.filter(s => s.title.trim() && s.url.trim());
    if (validSources.length === 0) {
      toast.error('Please add at least one source');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Analyze argument quality using AI
      const analysis = await analyzeArgument(formData.claim, formData.evidence);
      
      const newArgument: Argument = {
        id: Date.now().toString(),
        caseId,
        author: formData.author,
        stance: formData.stance,
        claim: formData.claim,
        evidence: formData.evidence,
        sources: validSources,
        qualityScore: analysis.error ? 0.75 : (analysis.qualityScore || 0.75),
        fallacies: analysis.error ? [] : (analysis.fallacies || []),
        createdAt: new Date().toISOString()
      };
      
      onAddArgument(newArgument);
      setOpen(false);
      setFormData({
        author: '',
        stance: 'neutral',
        claim: '',
        evidence: '',
        sources: [{ title: '', url: '', quality: 'medium' }]
      });
      
      toast.success('Argument Added', {
        description: `Quality Score: ${(newArgument.qualityScore * 100).toFixed(0)}%`
      });
    } catch (error) {
      toast.error('Failed to add argument');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {triggerButton || (
          <Button>
            <MessageSquare className="h-4 w-4 mr-2" />
            Add Argument
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Submit Argument</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="author">Your Name *</Label>
            <Input
              id="author"
              value={formData.author}
              onChange={(e) => setFormData({ ...formData, author: e.target.value })}
              placeholder="Enter your name or organization"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="stance">Stance *</Label>
            <Select value={formData.stance} onValueChange={(value) => setFormData({ ...formData, stance: value as ArgumentStance })}>
              <SelectTrigger id="stance">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="support">Support</SelectItem>
                <SelectItem value="oppose">Oppose</SelectItem>
                <SelectItem value="neutral">Neutral</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="claim">Claim *</Label>
            <Textarea
              id="claim"
              value={formData.claim}
              onChange={(e) => setFormData({ ...formData, claim: e.target.value })}
              placeholder="State your main claim clearly"
              rows={2}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="evidence">Evidence *</Label>
            <Textarea
              id="evidence"
              value={formData.evidence}
              onChange={(e) => setFormData({ ...formData, evidence: e.target.value })}
              placeholder="Provide supporting evidence with data and facts"
              rows={4}
              required
            />
          </div>
          <div className="space-y-2">
            <Label>Sources * (at least one required)</Label>
            {formData.sources.map((source, index) => (
              <div key={index} className="space-y-2 p-3 border rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Source {index + 1}</span>
                  {formData.sources.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeSource(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <Input
                  value={source.title}
                  onChange={(e) => updateSource(index, 'title', e.target.value)}
                  placeholder="Source title"
                />
                <Input
                  value={source.url}
                  onChange={(e) => updateSource(index, 'url', e.target.value)}
                  placeholder="Source URL"
                  type="url"
                />
                <Select
                  value={source.quality}
                  onValueChange={(value) => updateSource(index, 'quality', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High Quality</SelectItem>
                    <SelectItem value="medium">Medium Quality</SelectItem>
                    <SelectItem value="low">Low Quality</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            ))}
            <Button type="button" variant="outline" onClick={addSource} className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Another Source
            </Button>
          </div>
          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Analyzing & Submitting...
              </>
            ) : (
              'Submit Argument'
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}