import rawProposals from '@data/ai_proposals_2026.json';
import type { AiProposal, AiProposalsDataset } from '@/types/proposals';

export const PROPOSALS_DATA = rawProposals as AiProposalsDataset;

export const ALL_PROPOSALS: AiProposal[] = PROPOSALS_DATA.proposals;

export const GEMINI_PROPOSALS: AiProposal[] = ALL_PROPOSALS.filter(
  (p) => p.source === 'gemini-neon',
);

export const CHATGPT_PROPOSALS: AiProposal[] = ALL_PROPOSALS.filter(
  (p) => p.source === 'chatgpt-astra',
);

export const PROPOSALS_BY_ID: Map<string, AiProposal> = new Map(
  ALL_PROPOSALS.map((p) => [p.id, p]),
);

export const ALL_PROPOSAL_DISABILITIES: string[] = Array.from(
  new Set(ALL_PROPOSALS.flatMap((p) => p.disabilityKeys)),
).sort((a, b) => a.localeCompare(b, 'tr'));

export const RUBRIC_CRITERIA = [
  { key: 'originality' as const, label: 'Özgünlük', max: 25, color: '#4f46e5' },
  { key: 'callFit' as const, label: 'Çağrı uyumu', max: 25, color: '#059669' },
  { key: 'feasibility' as const, label: 'Uygulanabilirlik', max: 20, color: '#0284c7' },
  { key: 'measurability' as const, label: 'Ölçülebilirlik', max: 15, color: '#d97706' },
  { key: 'impact' as const, label: 'Yaygın etki', max: 15, color: '#7c3aed' },
];

export const USER_SCORE_CRITERIA = [
  { key: 'originality' as const, label: 'Özgünlük & Boşluk' },
  { key: 'feasibility' as const, label: '25 Günde Hazırlanabilirlik' },
  { key: 'accessAndTeam' as const, label: 'Erişim & Ekip Uyumu' },
  { key: 'impact' as const, label: 'Yaygın Etki' },
];

export function computeUserScoreTotal(
  score?: {
    originality: number;
    feasibility: number;
    accessAndTeam: number;
    impact: number;
  } | null,
): number | null {
  if (!score) return null;
  const values = [score.originality, score.feasibility, score.accessAndTeam, score.impact];
  if (values.every((v) => v === 0)) return null;
  return values.reduce((sum, v) => sum + v, 0);
}
