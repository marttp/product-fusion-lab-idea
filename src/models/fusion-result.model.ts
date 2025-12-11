export interface FusionResult {
  productName: string;
  tagline: string;
  executiveSummary: string;
  whatItIs: string;
  strategicAnalysis: { area: string; finding: string }[];
  inheritedDna: { source: string; carriesOver: string; strategicValue: string }[];
  targetMarket: {
    segments: { segment: string; description: string; whyTheyBuy: string }[];
    customerOverlap: 'HIGH' | 'MEDIUM' | 'LOW';
    overlapReasoning: string;
  };
  competitiveLandscape: { type: string; who: string; advantage: string }[];
  riskAssessment: { risk: string; level: 'HIGH' | 'MEDIUM' | 'LOW'; mitigation: string }[];
  goToMarketAngle: string;
  nextSteps: string[];
  confidenceScore: {
    market: number;
    strategic: number;
    execution: number;
    overall: number;
    justification: string;
  };
  fusionType: string; // e.g., "💰 REVENUE EXPANSION"
  diagram: string; // Mermaid or SVG string
}