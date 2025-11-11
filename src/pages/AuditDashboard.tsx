import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Scale, Shield, AlertTriangle, TrendingUp, Upload, FileText } from 'lucide-react';
import { mockAuditSignals } from '@/lib/mockData';

export default function AuditDashboard() {
  const getSeverityColor = (severity: number) => {
    if (severity >= 4) return 'bg-red-100 text-red-800 border-red-300';
    if (severity >= 3) return 'bg-orange-100 text-orange-800 border-orange-300';
    if (severity >= 2) return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    return 'bg-blue-100 text-blue-800 border-blue-300';
  };

  const getSeverityLabel = (severity: number) => {
    if (severity >= 4) return 'Critical';
    if (severity >= 3) return 'High';
    if (severity >= 2) return 'Medium';
    return 'Low';
  };

  const stats = [
    { label: 'Total Signals', value: mockAuditSignals.length, color: 'text-blue-600' },
    { label: 'Critical', value: mockAuditSignals.filter(s => s.severity >= 4).length, color: 'text-red-600' },
    { label: 'High Priority', value: mockAuditSignals.filter(s => s.severity === 3).length, color: 'text-orange-600' },
    { label: 'Under Review', value: mockAuditSignals.filter(s => s.severity <= 2).length, color: 'text-yellow-600' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <Scale className="h-8 w-8 text-slate-700" />
              <div>
                <h1 className="text-2xl font-bold text-slate-900">CIVIL MIND</h1>
                <p className="text-xs text-slate-600">Anti-Corruption Auditor</p>
              </div>
            </Link>
            <Button>
              <Upload className="h-4 w-4 mr-2" />
              Upload Data
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Anti-Corruption Auditor
          </h2>
          <p className="text-lg text-slate-600 mb-6">
            Automated risk detection through statistical analysis, graph analytics, and anomaly detection 
            across procurement, approvals, and budget allocations.
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
                  <p className={`text-4xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Detection Methods */}
        <Card className="mb-8 border-2 border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-900">
              <Shield className="h-5 w-5" />
              Detection Methods
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <h4 className="font-semibold text-red-900 mb-2">Statistical Analysis</h4>
                <ul className="space-y-1 text-red-800">
                  <li>• Baseline comparisons</li>
                  <li>• Outlier detection</li>
                  <li>• Trend analysis</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-red-900 mb-2">Graph Analytics</h4>
                <ul className="space-y-1 text-red-800">
                  <li>• Vendor concentration</li>
                  <li>• Conflict of interest patterns</li>
                  <li>• Network analysis</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-red-900 mb-2">Rule Engine</h4>
                <ul className="space-y-1 text-red-800">
                  <li>• Compliance checks</li>
                  <li>• Timeline validation</li>
                  <li>• Threshold monitoring</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Audit Signals */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-slate-900">Active Signals</h3>
            <Button variant="outline">
              <FileText className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          {mockAuditSignals.sort((a, b) => b.severity - a.severity).map((signal) => (
            <Card key={signal.id} className="border-2 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <AlertTriangle className={`h-5 w-5 ${signal.severity >= 4 ? 'text-red-600' : signal.severity >= 3 ? 'text-orange-600' : 'text-yellow-600'}`} />
                      <CardTitle className="text-xl">{signal.signal}</CardTitle>
                    </div>
                    <CardDescription className="text-base">
                      {signal.details.description}
                    </CardDescription>
                  </div>
                  <Badge className={`${getSeverityColor(signal.severity)} border text-base px-3 py-1`}>
                    {getSeverityLabel(signal.severity)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h5 className="font-semibold text-sm text-slate-600 mb-2">Evidence</h5>
                  <ul className="space-y-1">
                    {signal.details.evidence.map((item, idx) => (
                      <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                        <span className="text-slate-400 mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Alert className="bg-blue-50 border-blue-200">
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                  <AlertTitle className="text-blue-900">Recommendation</AlertTitle>
                  <AlertDescription className="text-blue-800">
                    {signal.details.recommendation}
                  </AlertDescription>
                </Alert>
                <div className="flex items-center justify-between pt-2 border-t">
                  <div className="text-sm text-slate-600">
                    <span className="font-medium">Dataset:</span> {signal.datasetRef}
                  </div>
                  <div className="text-sm text-slate-600">
                    {new Date(signal.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Upload Section */}
        <Card className="mt-12 bg-gradient-to-r from-slate-50 to-blue-50 border-2">
          <CardContent className="py-12 text-center">
            <Upload className="h-16 w-16 text-slate-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-slate-900 mb-2">
              Upload Procurement Data
            </h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              Upload CSV files containing procurement records, contract approvals, or budget data 
              for automated risk analysis and anomaly detection.
            </p>
            <div className="flex gap-4 justify-center">
              <Button size="lg">
                <Upload className="h-4 w-4 mr-2" />
                Upload CSV
              </Button>
              <Button size="lg" variant="outline">View Guidelines</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}