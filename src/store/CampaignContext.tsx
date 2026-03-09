import React, { createContext, useContext, useState, ReactNode } from 'react';

export type DialMode = 'auto_preview' | 'inbound' | 'manual';

export interface FormField {
  id: string;
  label: string;
  type: 'text' | 'select' | 'checkbox';
  options?: string[];
}

export interface CustomForm {
  id: string;
  name: string;
  fields: FormField[];
}

export interface Process {
  id: string;
  name: string;
  dialMode: DialMode;
  agentCount: number;
  assignedFormId?: string;
}

export interface Disposition {
  id: string;
  label: string;
  type: 'success' | 'neutral' | 'failure';
}

export interface Leadset {
  id: string;
  filename: string;
  count: number;
  uploadDate: string;
  assignedProcessId: string | null;
}

export interface Campaign {
  id: string;
  name: string;
  status: 'active' | 'paused';
  processes: Process[];
  dispositions: Disposition[];
  leadsets: Leadset[];
}

const initialForms: CustomForm[] = [
  {
    id: 'f1',
    name: 'B2B Sales Qualification',
    fields: [
      { id: 'q1', label: 'Company Size', type: 'select', options: ['1-10', '11-50', '51-200', '201+'] },
      { id: 'q2', label: 'Estimated Budget', type: 'text' },
      { id: 'q3', label: 'Is Decision Maker?', type: 'checkbox' },
      { id: 'q4', label: 'Current Solution', type: 'text' }
    ]
  },
  {
    id: 'f2',
    name: 'Candidate Screening',
    fields: [
      { id: 'q5', label: 'Years of Experience', type: 'text' },
      { id: 'q6', label: 'Willing to Relocate?', type: 'checkbox' },
      { id: 'q7', label: 'Expected Salary', type: 'text' },
    ]
  }
];

const initialCampaigns: Campaign[] = [
  {
    id: 'c1',
    name: 'Q4 Enterprise Sales',
    status: 'active',
    processes: [
      { id: 'p1', name: 'Sales Tier 1 (Cold)', dialMode: 'auto_preview', agentCount: 12, assignedFormId: 'f1' },
      { id: 'p2', name: 'Sales Tier 2 (Warm)', dialMode: 'manual', agentCount: 5, assignedFormId: 'f1' },
      { id: 'p3', name: 'Inbound Queries', dialMode: 'inbound', agentCount: 8 },
    ],
    dispositions: [
      { id: 'd1', label: 'Sale Closed', type: 'success' },
      { id: 'd2', label: 'Call Back Later', type: 'neutral' },
      { id: 'd3', label: 'Not Interested', type: 'failure' },
      { id: 'd4', label: 'Voicemail', type: 'neutral' },
    ],
    leadsets: [
      { id: 'l1', filename: 'us_enterprise_leads_oct.csv', count: 5000, uploadDate: '2026-10-01', assignedProcessId: 'p1' },
      { id: 'l2', filename: 'warm_callbacks_q3.csv', count: 350, uploadDate: '2026-10-05', assignedProcessId: 'p2' },
    ]
  },
  {
    id: 'c2',
    name: 'Tech Recruitment 2026',
    status: 'active',
    processes: [
      { id: 'p4', name: 'Initial Screening', dialMode: 'auto_preview', agentCount: 4, assignedFormId: 'f2' },
      { id: 'p5', name: 'Technical Interview', dialMode: 'manual', agentCount: 10 },
    ],
    dispositions: [
      { id: 'd5', label: 'Passed Screening', type: 'success' },
      { id: 'd6', label: 'Failed Screening', type: 'failure' },
      { id: 'd7', label: 'No Show', type: 'failure' },
      { id: 'd8', label: 'Rescheduled', type: 'neutral' },
    ],
    leadsets: [
      { id: 'l3', filename: 'engineering_applicants.csv', count: 1200, uploadDate: '2026-10-10', assignedProcessId: 'p4' },
    ]
  }
];

interface CampaignContextType {
  campaigns: Campaign[];
  setCampaigns: React.Dispatch<React.SetStateAction<Campaign[]>>;
  forms: CustomForm[];
  setForms: React.Dispatch<React.SetStateAction<CustomForm[]>>;
}

const CampaignContext = createContext<CampaignContextType | undefined>(undefined);

export function CampaignProvider({ children }: { children: ReactNode }) {
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);
  const [forms, setForms] = useState<CustomForm[]>(initialForms);

  return (
    <CampaignContext.Provider value={{ campaigns, setCampaigns, forms, setForms }}>
      {children}
    </CampaignContext.Provider>
  );
}

export function useCampaigns() {
  const context = useContext(CampaignContext);
  if (context === undefined) {
    throw new Error('useCampaigns must be used within a CampaignProvider');
  }
  return context;
}
