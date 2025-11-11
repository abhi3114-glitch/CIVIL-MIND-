import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { 
  Scale, ArrowLeft, FileText, TrendingUp, MessageSquare, Gavel,
  AlertTriangle, CheckCircle, Info, ExternalLink, Loader2
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { AddArgumentDialog } from '@/components/AddArgumentDialog';
import { analyzeConstitutionality, generatePolicyScenarios } from '@/lib/groq';
import { getAnalysisForCase, getScenariosForCase } from '@/lib/mockData';
import { toast } from 'sonner';

export default function CaseDetail() {
  const { id } = useParams<{ id: string }>();
  const { getCaseById, getArgumentsForCase, addArgument } = useAppStore();
  const caseItem = getCaseById(id || '');
  const caseArguments = getArgumentsForCase(id || '');
  
  const [analysis, setAnalysis] = useState(getAnalysisForCase(id || ''));
  const [scenarios, setScenarios] = useState(getScenariosForCase(id || ''));
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);

  if (!caseItem) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Case Not Found</CardTitle>
            <CardDescription>The requested case could not be found.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/cases">
              <Button>Back to Cases</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleRequestAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const result = await analyzeConstitutionality(
        caseItem.description,
        caseItem.jurisdiction
      );
      
      if (result.error) {
        toast.error('Analysis Error', {
          description: result.mockResponse 
            ? 'Groq API key not configured. Please add your API key to .env file.' 
            : result.error
        });
      } else {
        const newAnalysis = {
          id: `a_${Date.now()}`,
          caseId: caseItem.id,
          ...result,
          createdAt: new Date().toISOString()
        };
        setAnalysis(newAnalysis);
        toast.success('Analysis Complete', {
          description: 'Constitutional analysis has been generated.'
        });
      }
    } catch (error) {
      toast.error('Failed to generate analysis');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRunSimulation = async () => {
    setIsSimulating(true);
    try {
      const result = await generatePolicyScenarios(
        caseItem.description,
        caseItem.jurisdiction
      );
      
      if (result.error) {
        toast.error('Simulation Error', {
          description: result.mockResponse 
            ? 'Groq API key not configured. Please add your API key to .env file.' 
            : result.error
        });
      } else {
        // Parse the scenarios from the result
        const newScenarios = result.scenarios || [];
        setScenarios(newScenarios);
        toast.success('Simulation Complete', {
          description: `Generated ${newScenarios.length} scenario(s)`
        });
      }
    } catch (error) {
      toast.error('Failed to run simulation');
    } finally {
      setIsSimulating(false);
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'high':
        return 'text-red-600 bg-red-50';
      case 'medium':
        return 'text-yellow-600 bg-yellow-50';
      case 'low':
        return 'text-green-600 bg-green-50';
      default:
        return 'text-slate-600 bg-slate-50';
    }
  };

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/cases" className="flex items-center gap-3">
              <ArrowLeft className="h-6 w-6 text-slate-700" />
              <Scale className="h-8 w-8 text-slate-700" />
              <div>
                <h1 className="text-2xl font-bold text-slate-900">CIVIL MIND</h1>
                <p className="text-xs text-slate-600">Case Details</p>
              </div>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Case Overview */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div className="flex gap-3">
                <Badge variant="outline" className="capitalize text-base px-3 py-1">
                  {caseItem.kind}
                </Badge>
                <Badge className="text-base px-3 py-1 capitalize">
                  {caseItem.status}
                </Badge>
              </div>
              <Button variant="outline" onClick={() => toast.info('Decision workflow coming soon')}>
                <Gavel className="h-4 w-4 mr-2" />
                Request Decision
              </Button>
            </div>
            <CardTitle className="text-3xl mb-2">{caseItem.title}</CardTitle>
            <CardDescription className="text-lg">{caseItem.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="text-slate-600">Jurisdiction:</span>
                <p className="font-semibold text-slate-900">{caseItem.jurisdiction}</p>
              </div>
              <div>
                <span className="text-slate-600">Created:</span>
                <p className="font-semibold text-slate-900">
                  {new Date(caseItem.createdAt).toLocaleDateString()}
                </p>
              </div>
              {caseItem.creator && (
                <div>
                  <span className="text-slate-600">Creator:</span>
                  <p className="font-semibold text-slate-900">{caseItem.creator}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="analysis" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="analysis">
              <Scale className="h-4 w-4 mr-2" />
              Analysis
            </TabsTrigger>
            <TabsTrigger value="simulation">
              <TrendingUp className="h-4 w-4 mr-2" />
              Simulation
            </TabsTrigger>
            <TabsTrigger value="arguments">
              <MessageSquare className="h-4 w-4 mr-2" />
              Arguments
            </TabsTrigger>
            <TabsTrigger value="decision">
              <Gavel className="h-4 w-4 mr-2" />
              Decision
            </TabsTrigger>
          </TabsList>

          {/* Constitutional Analysis Tab */}
          <TabsContent value="analysis" className="space-y-6">
            {analysis ? (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Scale className="h-5 w-5" />
                      Constitutional Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-2">Summary</h4>
                      <p className="text-slate-700">{analysis.summary}</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3">Legality Score</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-slate-600">Compliance</span>
                            <span className="font-bold text-lg">
                              {(analysis.legalityScore * 100).toFixed(0)}%
                            </span>
                          </div>
                          <Progress value={analysis.legalityScore * 100} className="h-3" />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3">Uncertainty</h4>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-slate-600">Confidence</span>
                            <span className="font-bold text-lg">
                              {((1 - analysis.uncertainty) * 100).toFixed(0)}%
                            </span>
                          </div>
                          <Progress value={(1 - analysis.uncertainty) * 100} className="h-3" />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5" />
                      Rights & Risk Assessment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {analysis.rightsRisk.map((risk, idx) => (
                        <Alert key={idx} className={getRiskColor(risk.level)}>
                          <AlertTitle className="flex items-center justify-between">
                            <span>{risk.category}</span>
                            <Badge variant="outline" className="capitalize">
                              {risk.level} risk
                            </Badge>
                          </AlertTitle>
                          <AlertDescription>{risk.description}</AlertDescription>
                        </Alert>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {analysis.conflicts.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Info className="h-5 w-5" />
                        Potential Conflicts
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {analysis.conflicts.map((conflict, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-slate-400 mt-1">•</span>
                            <span className="text-slate-700">{conflict}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Legal Citations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {analysis.citations.map((citation, idx) => (
                        <div key={idx} className="border-l-4 border-blue-500 pl-4 py-2">
                          <h5 className="font-semibold text-slate-900">{citation.title}</h5>
                          <p className="text-sm text-slate-600 mb-1">{citation.section}</p>
                          <p className="text-sm text-slate-700">{citation.relevance}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <Scale className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No Analysis Available</h3>
                  <p className="text-slate-600 mb-6">
                    Constitutional analysis has not been performed for this case yet.
                  </p>
                  <Button onClick={handleRequestAnalysis} disabled={isAnalyzing}>
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      'Request Analysis'
                    )}
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Policy Simulation Tab */}
          <TabsContent value="simulation" className="space-y-6">
            {scenarios.length > 0 ? (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Scenario Comparison
                    </CardTitle>
                    <CardDescription>
                      Impact analysis across {scenarios.length} scenarios
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-2 font-semibold">Domain</th>
                            {scenarios.map((scenario) => (
                              <th key={scenario.id} className="text-center py-3 px-2 font-semibold">
                                {scenario.name}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {scenarios[0].metrics.map((_, metricIdx) => (
                            <tr key={metricIdx} className="border-b">
                              <td className="py-3 px-2 font-medium">
                                {scenarios[0].metrics[metricIdx].domain}
                              </td>
                              {scenarios.map((scenario) => {
                                const metric = scenario.metrics[metricIdx];
                                const changeColor = metric.change > 0 
                                  ? 'text-green-600' 
                                  : metric.change < 0 
                                  ? 'text-red-600' 
                                  : 'text-slate-600';
                                return (
                                  <td key={scenario.id} className="text-center py-3 px-2">
                                    <div className="font-semibold">{metric.projected.toFixed(1)}</div>
                                    <div className={`text-sm ${changeColor}`}>
                                      {metric.change > 0 ? '+' : ''}{metric.change.toFixed(1)}
                                    </div>
                                  </td>
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>

                {scenarios.slice(1).map((scenario) => (
                  <Card key={scenario.id}>
                    <CardHeader>
                      <CardTitle>{scenario.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-green-700 mb-2 flex items-center gap-2">
                          <CheckCircle className="h-4 w-4" />
                          Positive Impacts
                        </h4>
                        <ul className="space-y-1 ml-6">
                          {scenario.impact.positive.map((item, idx) => (
                            <li key={idx} className="text-sm text-slate-700">• {item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-red-700 mb-2 flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4" />
                          Negative Impacts
                        </h4>
                        <ul className="space-y-1 ml-6">
                          {scenario.impact.negative.map((item, idx) => (
                            <li key={idx} className="text-sm text-slate-700">• {item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-yellow-700 mb-2 flex items-center gap-2">
                          <Info className="h-4 w-4" />
                          Uncertain Factors
                        </h4>
                        <ul className="space-y-1 ml-6">
                          {scenario.impact.uncertain.map((item, idx) => (
                            <li key={idx} className="text-sm text-slate-700">• {item}</li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </>
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <TrendingUp className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No Simulations Available</h3>
                  <p className="text-slate-600 mb-6">
                    Policy impact simulations have not been run for this case yet.
                  </p>
                  <Button onClick={handleRunSimulation} disabled={isSimulating}>
                    {isSimulating ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Simulating...
                      </>
                    ) : (
                      'Run Simulation'
                    )}
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Arguments Tab */}
          <TabsContent value="arguments" className="space-y-6">
            {caseArguments.length > 0 ? (
              <>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">{caseArguments.length} Arguments</h3>
                  <AddArgumentDialog caseId={caseItem.id} onAddArgument={addArgument} />
                </div>
                <div className="space-y-4">
                  {caseArguments.map((arg) => (
                    <Card key={arg.id}>
                      <CardHeader>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge className={getStanceColor(arg.stance)} variant="outline">
                                {arg.stance}
                              </Badge>
                              <span className="text-sm text-slate-600">by {arg.author}</span>
                            </div>
                            <CardTitle className="text-lg">{arg.claim}</CardTitle>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-slate-600">Quality Score</div>
                            <div className="text-2xl font-bold text-blue-600">
                              {(arg.qualityScore * 100).toFixed(0)}
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <h5 className="font-semibold text-sm text-slate-600 mb-1">Evidence</h5>
                          <p className="text-slate-700">{arg.evidence}</p>
                        </div>
                        <div>
                          <h5 className="font-semibold text-sm text-slate-600 mb-2">Sources</h5>
                          <div className="space-y-2">
                            {arg.sources.map((source, idx) => (
                              <div key={idx} className="flex items-center justify-between text-sm">
                                <span className="text-slate-700">{source.title}</span>
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className="capitalize">
                                    {source.quality} quality
                                  </Badge>
                                  <ExternalLink className="h-4 w-4 text-slate-400" />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        {arg.fallacies.length > 0 && (
                          <Alert>
                            <AlertTriangle className="h-4 w-4" />
                            <AlertTitle>Potential Logical Issues</AlertTitle>
                            <AlertDescription>
                              {arg.fallacies.join(', ')}
                            </AlertDescription>
                          </Alert>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <MessageSquare className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No Arguments Yet</h3>
                  <p className="text-slate-600 mb-6">
                    Be the first to contribute to this deliberation.
                  </p>
                  <AddArgumentDialog caseId={caseItem.id} onAddArgument={addArgument} />
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Decision Tab */}
          <TabsContent value="decision">
            <Card>
              <CardContent className="py-12 text-center">
                <Gavel className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Decision Pending</h3>
                <p className="text-slate-600 mb-6">
                  This case is currently under review. A decision will be published once deliberation is complete.
                </p>
                <Button variant="outline" onClick={() => toast.info('Status update feature coming soon')}>
                  Request Status Update
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}