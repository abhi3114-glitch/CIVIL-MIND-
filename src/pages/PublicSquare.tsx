import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Scale, MessageSquare, TrendingUp, Users, Award, ArrowLeft } from 'lucide-react';
import { AddArgumentDialog } from '@/components/AddArgumentDialog';
import { useAppStore } from '@/lib/store';
import { toast } from 'sonner';

export default function PublicSquare() {
  const { cases, arguments: allArguments, addArgument } = useAppStore();

  const getStanceColor = (stance: string) => {
    switch (stance) {
      case 'support':
        return 'bg-green-100 text-green-800';
      case 'oppose':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  const avgQualityScore = allArguments.length > 0
    ? (allArguments.reduce((sum, arg) => sum + arg.qualityScore, 0) / allArguments.length * 100).toFixed(0)
    : '0';

  const stats = [
    { label: 'Active Cases', value: cases.filter(c => c.status === 'deliberation').length, icon: MessageSquare },
    { label: 'Total Arguments', value: allArguments.length, icon: Users },
    { label: 'Avg Quality Score', value: `${avgQualityScore}%`, icon: Award },
    { label: 'Participation Rate', value: '64%', icon: TrendingUp }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <ArrowLeft className="h-5 w-5 text-slate-600" />
              <Scale className="h-8 w-8 text-slate-700" />
              <div>
                <h1 className="text-2xl font-bold text-slate-900">CIVIL MIND</h1>
                <p className="text-xs text-slate-600">Evidence-Based Public Square</p>
              </div>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Evidence-Based Public Square
          </h2>
          <p className="text-lg text-slate-600 mb-6">
            Structured deliberation with quality metrics, source verification, and fallacy detection.
            Every argument must include claims, evidence, and credible sources.
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                    </div>
                    <Icon className="h-10 w-10 text-slate-400" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Discourse Quality Guidelines */}
        <Card className="mb-8 border-2 border-purple-200 bg-purple-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-purple-900">
              <Award className="h-5 w-5" />
              Discourse Quality Standards
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-semibold text-purple-900 mb-2">Required Elements</h4>
                <ul className="space-y-1 text-purple-800">
                  <li>✓ Clear claim statement</li>
                  <li>✓ Supporting evidence</li>
                  <li>✓ Source citations with quality ratings</li>
                  <li>✓ Acknowledgment of counterarguments</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-purple-900 mb-2">Quality Metrics</h4>
                <ul className="space-y-1 text-purple-800">
                  <li>• Civility and respectful tone</li>
                  <li>• Relevance to case issues</li>
                  <li>• Logical consistency</li>
                  <li>• Source credibility</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Arguments */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-slate-900">Recent Arguments</h3>
            <Button onClick={() => toast.info('Please select a case to submit an argument')}>
              <MessageSquare className="h-4 w-4 mr-2" />
              Submit Argument
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          {allArguments.map((arg) => {
            const relatedCase = cases.find(c => c.id === arg.caseId);
            return (
              <Card key={arg.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className={getStanceColor(arg.stance)} variant="outline">
                          {arg.stance}
                        </Badge>
                        <span className="text-sm text-slate-600">on</span>
                        <Link to={`/cases/${arg.caseId}`}>
                          <Badge variant="outline" className="hover:bg-slate-100 cursor-pointer">
                            {relatedCase?.title.substring(0, 40)}...
                          </Badge>
                        </Link>
                      </div>
                      <CardTitle className="text-xl mb-1">{arg.claim}</CardTitle>
                      <CardDescription>by {arg.author}</CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-slate-600 mb-1">Quality</div>
                      <div className="text-2xl font-bold text-blue-600">
                        {(arg.qualityScore * 100).toFixed(0)}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h5 className="font-semibold text-sm text-slate-600 mb-2">Evidence</h5>
                    <p className="text-slate-700">{arg.evidence}</p>
                  </div>
                  <div>
                    <h5 className="font-semibold text-sm text-slate-600 mb-2">Sources</h5>
                    <div className="flex flex-wrap gap-2">
                      {arg.sources.map((source, idx) => (
                        <Badge key={idx} variant="outline" className="capitalize">
                          {source.title} ({source.quality} quality)
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t">
                    <span className="text-sm text-slate-600">
                      {new Date(arg.createdAt).toLocaleDateString()}
                    </span>
                    <Link to={`/cases/${arg.caseId}`}>
                      <Button variant="ghost" size="sm">
                        View Full Discussion
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {allArguments.length === 0 && (
          <Card className="p-16 text-center border-2 shadow-lg bg-white/80 backdrop-blur-sm">
            <MessageSquare className="h-20 w-20 text-slate-300 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-slate-900 mb-3">No Arguments Yet</h3>
            <p className="text-slate-600 mb-8 text-lg">
              Be the first to contribute to evidence-based policy discussions.
            </p>
            <Link to="/cases">
              <Button size="lg">Browse Cases</Button>
            </Link>
          </Card>
        )}

        {/* Call to Action */}
        <Card className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 border-2">
          <CardContent className="py-12 text-center">
            <MessageSquare className="h-16 w-16 text-blue-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              Join the Deliberation
            </h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Contribute to evidence-based policy discussions. Your structured arguments help inform better decisions.
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/cases">
                <Button size="lg">Browse Cases</Button>
              </Link>
              <Button size="lg" variant="outline" onClick={() => toast.info('Guidelines feature coming soon')}>
                Learn Guidelines
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}