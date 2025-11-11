import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Scale, Plus, Search, Filter, FileText, CheckCircle, Clock, MessageSquare, ArrowLeft } from 'lucide-react';
import { mockCases } from '@/lib/mockData';
import type { CaseKind, CaseStatus } from '@/lib/types';

export default function Cases() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterKind, setFilterKind] = useState<CaseKind | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<CaseStatus | 'all'>('all');

  const filteredCases = mockCases.filter(caseItem => {
    const matchesSearch = caseItem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         caseItem.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesKind = filterKind === 'all' || caseItem.kind === filterKind;
    const matchesStatus = filterStatus === 'all' || caseItem.status === filterStatus;
    return matchesSearch && matchesKind && matchesStatus;
  });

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
      case 'draft':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <ArrowLeft className="h-5 w-5 text-slate-600" />
              <Scale className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  CIVIL MIND
                </h1>
                <p className="text-xs text-slate-600 font-medium">Case Management</p>
              </div>
            </Link>
            <Button className="shadow-md hover:shadow-lg transition-all">
              <Plus className="h-4 w-4 mr-2" />
              New Case
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <Card className="mb-8 border-2 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Filter className="h-5 w-5 text-blue-600" />
              Search & Filter Cases
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="md:col-span-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input
                    placeholder="Search cases..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 border-2 focus:border-blue-400"
                  />
                </div>
              </div>
              <div>
                <Select value={filterKind} onValueChange={(value) => setFilterKind(value as CaseKind | 'all')}>
                  <SelectTrigger className="border-2 focus:border-blue-400">
                    <SelectValue placeholder="Case Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="policy">Policy</SelectItem>
                    <SelectItem value="complaint">Complaint</SelectItem>
                    <SelectItem value="proposal">Proposal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Select value={filterStatus} onValueChange={(value) => setFilterStatus(value as CaseStatus | 'all')}>
                  <SelectTrigger className="border-2 focus:border-blue-400">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="review">Review</SelectItem>
                    <SelectItem value="deliberation">Deliberation</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">
            {filteredCases.length} {filteredCases.length === 1 ? 'Case' : 'Cases'} Found
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCases.map((caseItem) => (
            <Link key={caseItem.id} to={`/cases/${caseItem.id}`}>
              <Card className="hover:shadow-2xl transition-all duration-300 cursor-pointer h-full border-2 hover:border-blue-300 bg-white/80 backdrop-blur-sm hover:scale-[1.02]">
                <CardHeader>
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
                  <CardDescription className="line-clamp-3 text-base leading-relaxed">
                    {caseItem.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm border-t pt-3">
                      <span className="text-slate-600 font-medium">Jurisdiction:</span>
                      <span className="font-semibold text-slate-900">{caseItem.jurisdiction}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600 font-medium">Created:</span>
                      <span className="font-semibold text-slate-900">
                        {new Date(caseItem.createdAt).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                    {caseItem.creator && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600 font-medium">By:</span>
                        <span className="font-semibold text-slate-900 line-clamp-1">{caseItem.creator}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filteredCases.length === 0 && (
          <Card className="p-16 text-center border-2 shadow-lg bg-white/80 backdrop-blur-sm">
            <FileText className="h-20 w-20 text-slate-300 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-slate-900 mb-3">No Cases Found</h3>
            <p className="text-slate-600 mb-8 text-lg">
              Try adjusting your search or filters, or create a new case.
            </p>
            <Button size="lg" className="shadow-md hover:shadow-lg">
              <Plus className="h-4 w-4 mr-2" />
              Create New Case
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}