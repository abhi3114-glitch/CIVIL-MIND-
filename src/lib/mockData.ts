// Mock data for MVP demonstration - Indian context
import { Case, ConstitutionalAnalysis, Scenario, Argument, AuditSignal } from './types';

export const mockCases: Case[] = [
  {
    id: '1',
    kind: 'policy',
    title: 'Universal Basic Income Pilot Program for Rural India',
    description: 'Proposal to implement a 2-year UBI pilot program for 50,000 residents in rural districts, providing ₹5,000 monthly payments to address poverty and economic inequality.',
    status: 'deliberation',
    jurisdiction: 'Central Government',
    createdAt: '2024-01-15T10:00:00Z',
    creator: 'NITI Aayog Policy Research'
  },
  {
    id: '2',
    kind: 'complaint',
    title: 'Public Procurement Transparency Violation - Highway Contract',
    description: 'Citizens allege lack of transparency in recent National Highway contract awards under violation of Right to Information Act, requesting audit and review.',
    status: 'review',
    jurisdiction: 'State Government',
    createdAt: '2024-01-20T14:30:00Z',
    creator: 'Citizens for Transparency Coalition'
  },
  {
    id: '3',
    kind: 'proposal',
    title: 'Digital Personal Data Protection Amendment',
    description: 'Legislative proposal to strengthen data protection rights under the Digital Personal Data Protection Act, 2023, establishing clear consent requirements and penalties.',
    status: 'draft',
    jurisdiction: 'Central Government',
    createdAt: '2024-01-25T09:15:00Z',
    creator: 'Digital Rights Foundation India'
  }
];

export const mockAnalysis: ConstitutionalAnalysis = {
  id: 'a1',
  caseId: '1',
  summary: 'The proposed Universal Basic Income pilot program aligns with constitutional principles under Article 38 (State to secure a social order for the promotion of welfare) and Article 39 (certain principles of policy). The Directive Principles of State Policy support such welfare measures. However, implementation requires careful consideration of Article 14 (Right to Equality) regarding geographic limitations and budgetary constraints under Article 112-117 (Financial Provisions).',
  legalityScore: 0.82,
  uncertainty: 0.22,
  rightsRisk: [
    {
      category: 'Right to Equality (Article 14)',
      level: 'medium',
      description: 'Geographic limitation to rural areas may raise equal protection concerns. However, reasonable classification under Article 14 permits differential treatment if based on intelligible differentia having rational nexus with the object sought to be achieved.'
    },
    {
      category: 'Right to Life and Personal Liberty (Article 21)',
      level: 'low',
      description: 'Program enhances right to livelihood which is integral to Article 21. Clear eligibility criteria and appeal mechanisms satisfy procedural due process requirements as established in Maneka Gandhi v. Union of India (1978).'
    }
  ],
  conflicts: [
    'Potential conflict with existing MGNREGA and other rural employment guarantee schemes requiring work requirements',
    'May require reconciliation with state-level welfare programs under Entry 23, List II (State List) of Seventh Schedule',
    'Budgetary allocation requires compliance with Article 112 (Annual Financial Statement) and parliamentary approval'
  ],
  citations: [
    {
      title: 'Constitution of India - Article 38',
      section: 'Directive Principles of State Policy',
      relevance: 'State shall strive to promote welfare of people by securing social order. Provides constitutional foundation for welfare programs.'
    },
    {
      title: 'Constitution of India - Article 39',
      section: 'Certain principles of policy to be followed by the State',
      relevance: 'Directs state to ensure adequate means of livelihood and equitable distribution of material resources. Direct support for UBI concept.'
    },
    {
      title: 'Constitution of India - Article 14',
      section: 'Equality before law',
      relevance: 'Requires equal treatment but permits reasonable classification. Geographic targeting must satisfy twin test of intelligible differentia and rational nexus.'
    },
    {
      title: 'Maneka Gandhi v. Union of India (1978)',
      section: 'AIR 1978 SC 597',
      relevance: 'Established that Article 21 includes right to livelihood. Procedure established by law must be fair, just and reasonable.'
    }
  ],
  createdAt: '2024-01-16T11:00:00Z'
};

export const mockScenarios: Scenario[] = [
  {
    id: 's1',
    caseId: '1',
    name: 'Baseline (No UBI)',
    assumptions: { implementation: 'none', budget: 0 },
    metrics: [
      { domain: 'Poverty Rate (BPL)', baseline: 21.9, projected: 21.9, change: 0 },
      { domain: 'Rural Employment', baseline: 46.5, projected: 46.5, change: 0 },
      { domain: 'Health Outcomes Index', baseline: 58, projected: 58, change: 0 },
      { domain: 'Education Enrollment', baseline: 64, projected: 64, change: 0 },
      { domain: 'Women Workforce Participation', baseline: 23.5, projected: 23.5, change: 0 }
    ],
    impact: {
      positive: [],
      negative: [],
      uncertain: []
    },
    createdAt: '2024-01-16T12:00:00Z'
  },
  {
    id: 's2',
    caseId: '1',
    name: 'Conservative Scenario',
    assumptions: { implementation: 'gradual', budget: 3000000000, participation: 0.65 },
    metrics: [
      { domain: 'Poverty Rate (BPL)', baseline: 21.9, projected: 18.7, change: -3.2 },
      { domain: 'Rural Employment', baseline: 46.5, projected: 45.2, change: -1.3 },
      { domain: 'Health Outcomes Index', baseline: 58, projected: 63, change: 5 },
      { domain: 'Education Enrollment', baseline: 64, projected: 68, change: 4 },
      { domain: 'Women Workforce Participation', baseline: 23.5, projected: 25.8, change: 2.3 }
    ],
    impact: {
      positive: [
        'Significant reduction in Below Poverty Line (BPL) households',
        'Improved nutrition and health outcomes due to reduced financial stress',
        'Increased school enrollment and reduced dropout rates',
        'Enhanced women empowerment through direct cash transfers',
        'Reduced distress migration from rural to urban areas'
      ],
      negative: [
        'Slight reduction in MGNREGA participation rates',
        'Substantial budget allocation of ₹3,000 crores annually',
        'Administrative complexity in Aadhaar-based direct benefit transfer',
        'Potential inflationary pressure in local rural markets'
      ],
      uncertain: [
        'Long-term impact on agricultural labor availability',
        'Sustainability beyond pilot period without central funding',
        'Political feasibility of scaling to national level',
        'Integration with existing PM-KISAN and other schemes'
      ]
    },
    createdAt: '2024-01-16T12:00:00Z'
  },
  {
    id: 's3',
    caseId: '1',
    name: 'Optimistic Scenario',
    assumptions: { implementation: 'full', budget: 3000000000, participation: 0.92 },
    metrics: [
      { domain: 'Poverty Rate (BPL)', baseline: 21.9, projected: 15.3, change: -6.6 },
      { domain: 'Rural Employment', baseline: 46.5, projected: 48.1, change: 1.6 },
      { domain: 'Health Outcomes Index', baseline: 58, projected: 68, change: 10 },
      { domain: 'Education Enrollment', baseline: 64, projected: 74, change: 10 },
      { domain: 'Women Workforce Participation', baseline: 23.5, projected: 28.9, change: 5.4 }
    ],
    impact: {
      positive: [
        'Major poverty reduction surpassing SDG targets',
        'Enhanced rural entrepreneurship and micro-enterprise development',
        'Significant improvements in maternal and child health indicators',
        'Increased educational attainment and skill development',
        'Greater financial inclusion and digital literacy',
        'Strengthened women economic independence and decision-making power',
        'Reduced child labor and improved child welfare'
      ],
      negative: [
        'High initial budget requirement of ₹3,000 crores',
        'Complex coordination between central and state governments',
        'Infrastructure requirements for digital payment systems in remote areas',
        'Monitoring and evaluation costs'
      ],
      uncertain: [
        'Impact on traditional joint family support systems',
        'Long-term fiscal sustainability and tax revenue implications',
        'Scalability to all-India implementation',
        'Political consensus across party lines',
        'Integration with GST compensation and state finances'
      ]
    },
    createdAt: '2024-01-16T12:00:00Z'
  }
];

export const mockArguments: Argument[] = [
  {
    id: 'arg1',
    caseId: '1',
    author: 'Dr. Priya Sharma, Economist',
    stance: 'support',
    claim: 'UBI reduces poverty more effectively than existing fragmented welfare schemes in India',
    evidence: 'Analysis of Madhya Pradesh UBI pilot (2011-2013) showed 36% poverty reduction compared to 18% under traditional schemes. Direct cash transfers eliminate middlemen and leakages estimated at 40% in PDS system. Study covered 6,000 individuals across 8 villages.',
    sources: [
      {
        title: 'SEWA Bharat UBI Pilot Study, Economic & Political Weekly 2014',
        url: 'https://example.com/study1',
        quality: 'high'
      },
      {
        title: 'India Public Distribution System Leakages Report, World Bank 2018',
        url: 'https://example.com/study2',
        quality: 'high'
      }
    ],
    qualityScore: 0.88,
    fallacies: [],
    createdAt: '2024-01-17T10:00:00Z'
  },
  {
    id: 'arg2',
    caseId: '1',
    author: 'Prof. Rajesh Kumar, Labour Economics',
    stance: 'oppose',
    claim: 'UBI may reduce participation in MGNREGA and agricultural labor, harming rural economy',
    evidence: 'Sikkim pilot data indicates 15% reduction in MGNREGA enrollment. Agricultural labor shortage during peak seasons increased by 22%. However, effects vary significantly by region and existing wage levels. Data from 12 districts over 18 months.',
    sources: [
      {
        title: 'Impact of Cash Transfers on Rural Labor Markets, Indian Journal of Labour Economics 2022',
        url: 'https://example.com/study3',
        quality: 'high'
      },
      {
        title: 'MGNREGA and UBI Interaction Study, NITI Aayog 2023',
        url: 'https://example.com/study4',
        quality: 'high'
      }
    ],
    qualityScore: 0.82,
    fallacies: [],
    createdAt: '2024-01-17T14:30:00Z'
  },
  {
    id: 'arg3',
    caseId: '1',
    author: 'Advocate Meera Reddy, Constitutional Law',
    stance: 'neutral',
    claim: 'UBI constitutionality depends on implementation design and compliance with Article 14',
    evidence: 'Supreme Court in State of Kerala v. N.M. Thomas (1976) upheld reasonable classification for welfare schemes. Geographic targeting permissible if based on objective poverty data. However, exclusion criteria must be transparent and appealable per Olga Tellis v. Bombay Municipal Corporation (1985).',
    sources: [
      {
        title: 'State of Kerala v. N.M. Thomas, AIR 1976 SC 490',
        url: 'https://example.com/case1',
        quality: 'high'
      },
      {
        title: 'Olga Tellis v. Bombay Municipal Corporation, AIR 1986 SC 180',
        url: 'https://example.com/case2',
        quality: 'high'
      }
    ],
    qualityScore: 0.85,
    fallacies: [],
    createdAt: '2024-01-18T09:15:00Z'
  }
];

export const mockAuditSignals: AuditSignal[] = [
  {
    id: 'audit1',
    signal: 'Vendor Concentration Risk - Highway Construction',
    severity: 4,
    details: {
      description: 'Single vendor awarded 72% of National Highway contracts in Maharashtra (Q4 2023) worth ₹450 crores, significantly exceeding 25% concentration threshold',
      evidence: [
        'ABC Infrastructure Ltd: 18 contracts totaling ₹324 crores',
        'Next largest vendor: 4 contracts totaling ₹65 crores',
        'Historical 3-year average concentration: 28% maximum',
        'Contracts awarded without open competitive bidding in 12 cases',
        'Same evaluation committee members across all awards'
      ],
      recommendation: 'Immediate review under Prevention of Corruption Act, 1988 and CVC guidelines. Expand vendor outreach per GFR Rule 161. Institute independent technical evaluation committee. Consider invoking Section 17A for prior approval before prosecution.'
    },
    datasetRef: 'morth_procurement_q4_2023.csv',
    createdAt: '2024-01-10T08:00:00Z'
  },
  {
    id: 'audit2',
    signal: 'Anomalous Approval Timeline - Violation of GFR',
    severity: 3,
    details: {
      description: 'Contract approved in 3 days versus mandated 21-day minimum under GFR Rule 170, without emergency declaration. Value ₹23 crores exceeds expedited threshold.',
      evidence: [
        'Contract #MH/2024/089: Submitted January 5, Approved January 8',
        'Value: ₹23 crores (above ₹10 crore expedited threshold per GFR Rule 136)',
        'No emergency declaration under Disaster Management Act, 2005',
        'Technical evaluation report dated same day as submission',
        'Financial concurrence obtained in 6 hours versus standard 7 days',
        'No competitive bidding despite value exceeding ₹5 crore limit'
      ],
      recommendation: 'Investigate under CVC guidelines for procurement. Verify compliance with GFR Rules 136, 144, and 170. Review delegation of financial powers. Assess potential violation of Section 13(1)(d) of Prevention of Corruption Act regarding abuse of official position.'
    },
    datasetRef: 'state_approvals_jan_2024.csv',
    createdAt: '2024-01-12T15:30:00Z'
  },
  {
    id: 'audit3',
    signal: 'Budget Reallocation Pattern - Lack of Legislative Approval',
    severity: 2,
    details: {
      description: 'Unusual pattern of budget transfers from education to infrastructure totaling ₹50 crores in 6 weeks, without State Legislature approval as required under Article 205',
      evidence: [
        'Five transfers totaling ₹50 crores between January-February 2024',
        'Education budget reduced by 12% affecting Sarva Shiksha Abhiyan',
        'No supplementary demand for grants placed before Legislature',
        'Transfers exceed 10% threshold requiring legislative approval per State Financial Rules',
        'No public notice or RTI disclosure despite mandatory transparency',
        'Violates Budget Manual provisions on re-appropriation limits'
      ],
      recommendation: 'Review compliance with Article 205 (Supplementary grants) and Article 206 (Votes on account). Ensure transparency per RTI Act, 2005 Section 4. Verify delegation of re-appropriation powers under State Financial Rules. Consider CAG audit under CAG (DPC) Act, 1971.'
    },
    datasetRef: 'state_budget_transfers_2024.csv',
    createdAt: '2024-01-15T11:00:00Z'
  }
];

// Helper function to get case by ID
export const getCaseById = (id: string): Case | undefined => {
  return mockCases.find(c => c.id === id);
};

// Helper function to get analysis for case
export const getAnalysisForCase = (caseId: string): ConstitutionalAnalysis | undefined => {
  return caseId === '1' ? mockAnalysis : undefined;
};

// Helper function to get scenarios for case
export const getScenariosForCase = (caseId: string): Scenario[] => {
  return mockScenarios.filter(s => s.caseId === caseId);
};

// Helper function to get arguments for case
export const getArgumentsForCase = (caseId: string): Argument[] => {
  return mockArguments.filter(a => a.caseId === caseId);
};