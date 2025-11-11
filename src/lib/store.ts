import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockCases, mockArguments, mockAuditSignals } from './mockData';
import type { Case, Argument, AuditSignal } from './types';

interface AppState {
  cases: Case[];
  arguments: Argument[];
  auditSignals: AuditSignal[];
  addCase: (caseData: Case) => void;
  addArgument: (argument: Argument) => void;
  addAuditSignals: (signals: AuditSignal[]) => void;
  getCaseById: (id: string) => Case | undefined;
  getArgumentsForCase: (caseId: string) => Argument[];
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      cases: mockCases,
      arguments: mockArguments,
      auditSignals: mockAuditSignals,
      
      addCase: (caseData) =>
        set((state) => ({
          cases: [caseData, ...state.cases]
        })),
      
      addArgument: (argument) =>
        set((state) => ({
          arguments: [argument, ...state.arguments]
        })),
      
      addAuditSignals: (signals) =>
        set((state) => ({
          auditSignals: [...signals, ...state.auditSignals]
        })),
      
      getCaseById: (id) => get().cases.find((c) => c.id === id),
      
      getArgumentsForCase: (caseId) =>
        get().arguments.filter((a) => a.caseId === caseId)
    }),
    {
      name: 'civil-mind-storage'
    }
  )
);