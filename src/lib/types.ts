// Core type definitions for CIVIL MIND platform

export type UserRole = 'citizen' | 'moderator' | 'analyst' | 'official' | 'auditor' | 'admin';

export type CaseKind = 'policy' | 'complaint' | 'proposal';

export type CaseStatus = 'draft' | 'review' | 'deliberation' | 'resolved' | 'archived';

export type ArgumentStance = 'support' | 'oppose' | 'neutral';

export interface Case {
  id: string;
  kind: CaseKind;
  title: string;
  description: string;
  status: CaseStatus;
  jurisdiction: string;
  createdAt: string;
  creator?: string;
}

export interface ConstitutionalAnalysis {
  id: string;
  caseId: string;
  summary: string;
  legalityScore: number; // 0-1
  uncertainty: number; // 0-1
  rightsRisk: {
    category: string;
    level: 'low' | 'medium' | 'high';
    description: string;
  }[];
  conflicts: string[];
  citations: {
    title: string;
    section: string;
    relevance: string;
  }[];
  createdAt: string;
}

export interface Scenario {
  id: string;
  caseId: string;
  name: string;
  assumptions: Record<string, string | number | boolean>;
  metrics: {
    domain: string;
    baseline: number;
    projected: number;
    change: number;
  }[];
  impact: {
    positive: string[];
    negative: string[];
    uncertain: string[];
  };
  createdAt: string;
}

export interface Argument {
  id: string;
  caseId: string;
  author: string;
  stance: ArgumentStance;
  claim: string;
  evidence: string;
  sources: {
    title: string;
    url: string;
    quality: 'high' | 'medium' | 'low';
  }[];
  qualityScore: number;
  fallacies: string[];
  createdAt: string;
}

export interface AuditSignal {
  id: string;
  signal: string;
  severity: 1 | 2 | 3 | 4 | 5;
  details: {
    description: string;
    evidence: string[];
    recommendation: string;
  };
  datasetRef: string;
  createdAt: string;
}

export interface Decision {
  id: string;
  caseId: string;
  decidedBy: string;
  resolution: string;
  rationale: string;
  constraints: string[];
  publicationDate: string;
  createdAt: string;
}