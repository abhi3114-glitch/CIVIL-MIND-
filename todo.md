# CIVIL MIND MVP Implementation Plan

## Overview
Building a hybrid constitutional governance platform with 4 core modules, mobile-first design, Supabase backend integration.

## Core Files to Create (8 files max - HARD LIMIT)

### 1. **src/pages/Index.tsx** - Main Dashboard/Landing
- Hero section with platform overview
- Quick access cards to 4 modules
- Recent cases feed
- Mobile-first navigation

### 2. **src/pages/Cases.tsx** - Case Management
- List view of all cases (policy/complaint/proposal)
- Filter by status, kind, jurisdiction
- Create new case button
- Case cards with status indicators

### 3. **src/pages/CaseDetail.tsx** - Individual Case View
- Case information display
- Tabs: Analysis, Simulation, Arguments, Decision
- Constitutional analysis panel
- Scenario comparison
- Argument thread

### 4. **src/pages/PublicSquare.tsx** - Evidence-Based Discussion
- Structured argument submission form
- Argument list with quality scores
- Claim/Evidence/Source structure
- Fallacy detection indicators

### 5. **src/components/ConstitutionalAnalysis.tsx** - Analysis Display Component
- Legality score visualization
- Rights-risk matrix
- Conflicts list
- Citations display
- Uncertainty indicator

### 6. **src/components/PolicySimulator.tsx** - Simulation Component
- Scenario input form
- Impact distribution charts
- Trade-off comparison table
- Risk heatmap visualization

### 7. **src/components/AuditDashboard.tsx** - Auditor Signals
- Risk signal cards
- Severity indicators
- Alert list with evidence
- CSV upload for procurement data

### 8. **src/lib/supabase.ts** - Supabase Client Setup
- Client initialization
- Auth helpers
- Type definitions for tables

## Implementation Strategy (MVP - Simplest Approach)

### Phase 1: Core Structure (Current)
- Set up routing for main pages
- Create basic layout with navigation
- Implement mock data structure

### Phase 2: UI Components
- Build reusable components for each module
- Use shadcn-ui components (Card, Tabs, Badge, etc.)
- Mobile-responsive design with Tailwind

### Phase 3: Data Layer (Simplified)
- localStorage for MVP (no Supabase initially)
- Mock AI responses with structured data
- Client-side filtering and search

### Features Included in MVP:
✅ Case creation (policy/complaint/proposal)
✅ Constitutional analysis display (mock data)
✅ Basic scenario comparison (2-3 scenarios)
✅ Structured argument submission
✅ Audit signal visualization
✅ Role-based UI (citizen view only for MVP)
✅ Mobile-first responsive design

### Features Deferred (Post-MVP):
❌ Real Supabase integration
❌ Actual AI/LLM integration
❌ Vector search for legal corpus
❌ Real-time collaboration
❌ Advanced causal graph simulation
❌ Multi-role authentication
❌ CSV upload and processing

## Design Approach
- Institutional, neutral color palette (slate/blue)
- High contrast for accessibility
- Clear iconography (Lucide React)
- Subtle animations with Framer Motion
- Bottom nav for mobile, sidebar for desktop

## Technical Notes
- Use React Router for navigation
- TypeScript for type safety
- Tailwind for styling
- shadcn-ui components (already installed)
- Mock data in JSON format within components