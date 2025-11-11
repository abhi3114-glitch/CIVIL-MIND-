import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Scale, TrendingUp, Shield, MessageSquare, FileText, AlertTriangle, CheckCircle, Clock, Sparkles } from 'lucide-react';
import { mockCases } from '@/lib/mockData';

export default function Index() {
  const modules = [
    {
      icon: Scale,
      title: 'Constitutional Interpreter',
      description: 'AI-augmented legal analysis with constitutional alignment and rights-risk assessment under Indian Constitution',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      link: '/cases'
    },
    {
      icon: TrendingUp,
      title: 'Policy Simulator',
      description: 'Impact modeling with causal graphs and scenario comparison for evidence-based policy decisions',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      link: '/cases'
    },
    {
      icon: Shield,
      title: 'Anti-Corruption Auditor',
      description: 'Risk detection, anomaly analysis, and procurement oversight under Prevention of Corruption Act',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      link: '/audit'
    },
    {
      icon: MessageSquare,
      title: 'Evidence-Based Public Square',
      description: 'Structured deliberation with quality metrics, source verification and fallacy detection',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      link: '/public-square'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'resolved':
        return <CheckCircle className="h-4 w-4" />;
      case 'deliberation':
        return <MessageSquare className="h-4 w-4" />;
      case 'review':
        return <Clock className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'resolved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'deliberation':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'review':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Scale className="h-10 w-10 text-blue-600" />
                <Sparkles className="h-4 w-4 text-amber-500 absolute -top-1 -right-1" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  CIVIL MIND
                </h1>
                <p className="text-xs text-slate-600 font-medium">Hybrid Constitutional Governance Platform</p>
              </div>
            </div>
            <Link to="/cases">
              <Button className="shadow-md hover:shadow-lg transition-all">
                View All Cases
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            Powered by AI - Groq Llama 3.1
          </div>
          <h2 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">
            AI-Augmented Governance for
            <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Transparent Democracy
            </span>
          </h2>
          <p className="text-xl text-slate-600 mb-8 leading-relaxed">
            Operationalizing constitutional principles through transparent decision-making, 
            participatory democracy, and evidence-based policy analysis aligned with Indian Constitution and laws.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Badge variant="secondary" className="px-5 py-2.5 text-sm border shadow-sm">
              <Shield className="h-4 w-4 mr-2" />
              Human-in-the-loop
            </Badge>
            <Badge variant="secondary" className="px-5 py-2.5 text-sm border shadow-sm">
              <Scale className="h-4 w-4 mr-2" />
              Constitution First
            </Badge>
            <Badge variant="secondary" className="px-5 py-2.5 text-sm border shadow-sm">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Transparency by Default
            </Badge>
          </div>
        </div>

        {/* Core Modules */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <Link key={module.title} to={module.link}>
                <Card className={`hover:shadow-2xl transition-all duration-300 cursor-pointer h-full border-2 ${module.borderColor} hover:scale-[1.02] bg-white/80 backdrop-blur-sm`}>
                  <CardHeader className="pb-4">
                    <div className={`w-14 h-14 rounded-xl ${module.bgColor} flex items-center justify-center mb-4 shadow-md`}>
                      <Icon className={`h-7 w-7 ${module.color}`} />
                    </div>
                    <CardTitle className="text-2xl mb-2">{module.title}</CardTitle>
                    <CardDescription className="text-base leading-relaxed text-slate-600">
                      {module.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Recent Cases */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-3xl font-bold text-slate-900 mb-2">Recent Cases</h3>
              <p className="text-slate-600">Active policy discussions and legal analyses</p>
            </div>
            <Link to="/cases">
              <Button variant="outline" className="shadow-sm hover:shadow-md transition-all">
                View All
              </Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {mockCases.map((caseItem) => (
              <Link key={caseItem.id} to={`/cases/${caseItem.id}`}>
                <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer h-full border-2 hover:border-blue-300 bg-white/80 backdrop-blur-sm hover:scale-[1.02]">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between mb-3">
                      <Badge variant="outline" className="capitalize font-medium border-2">
                        {caseItem.kind}
                      </Badge>
                      <Badge className={`${getStatusColor(caseItem.status)} border`}>
                        <span className="flex items-center gap-1.5">
                          {getStatusIcon(caseItem.status)}
                          <span className="capitalize">{caseItem.status}</span>
                        </span>
                      </Badge>
                    </div>
                    <CardTitle className="text-lg line-clamp-2 leading-snug">{caseItem.title}</CardTitle>
                    <CardDescription className="line-clamp-3 text-sm leading-relaxed">
                      {caseItem.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center justify-between text-sm text-slate-600 pt-3 border-t">
                      <span className="font-medium">{caseItem.jurisdiction}</span>
                      <span>{new Date(caseItem.createdAt).toLocaleDateString('en-IN')}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-md border-t border-slate-200 mt-20">
        <div className="container mx-auto px-4 py-10">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Scale className="h-6 w-6 text-blue-600" />
              <span className="text-lg font-bold text-slate-900">CIVIL MIND</span>
            </div>
            <p className="text-sm text-slate-600 mb-3 max-w-2xl mx-auto">
              <strong>Disclaimer:</strong> This system provides structured analysis and options, not legal advice.
              All decisions require human review and accountability.
            </p>
            <p className="text-sm text-slate-500">
              &copy; 2024 CIVIL MIND Platform. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}