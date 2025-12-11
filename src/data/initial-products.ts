import { Product } from '../models/product.model';

export const initialProducts: Product[] = [
  // PROFIT CENTER
  {
    id: 'prod_1',
    name: 'SpendTrack',
    description: 'AI-powered spending insights and budgeting tool with automated categorization and savings recommendations.',
    targetCustomer: 'Retail banking customers, millennials and Gen-Z users',
    keyFeatures: ['Auto-categorization', 'spending alerts', 'budget goals', 'savings nudges', 'merchant insights', 'subscription detection'],
    coreDataAssets: 'Transaction history, spending patterns, merchant data, category benchmarks, savings behavior',
    category: 'Analytics',
    color: '#22d3ee',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING'
  },
  {
    id: 'prod_2',
    name: 'InstantLend',
    description: 'Real-time personal loan and credit line origination with instant decisioning.',
    targetCustomer: 'Credit-seeking customers, thin-file borrowers',
    keyFeatures: ['60-second approval', 'dynamic credit limits', 'flexible repayment', 'rate personalization'],
    coreDataAssets: 'Credit decisioning models, repayment history, income verification data, risk scores',
    category: 'Lending',
    color: '#34d399',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING'
  },
  {
    id: 'prod_3',
    name: 'CardRewards',
    description: 'Personalized cashback and rewards program with merchant partnerships.',
    targetCustomer: 'Active card users, rewards-motivated spenders',
    keyFeatures: ['Dynamic cashback rates', 'merchant offers', 'reward redemption', 'spend challenges', 'tier progression'],
    coreDataAssets: 'Spend category data, merchant partnerships, redemption patterns, customer lifetime value',
    category: 'Rewards',
    color: '#a78bfa',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING'
  },
  {
    id: 'prod_4',
    name: 'BizAccount',
    description: 'SME business banking with invoicing, expense management, and cash flow tools.',
    targetCustomer: 'Small business owners, freelancers, gig workers',
    keyFeatures: ['Business accounts', 'invoicing', 'expense tracking', 'tax categorization', 'multi-user access'],
    coreDataAssets: 'Business transaction data, invoice payment patterns, cash flow metrics, industry benchmarks',
    category: 'Business',
    color: '#f472b6',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING'
  },
  {
    id: 'prod_5',
    name: 'WealthSimple',
    description: 'Automated investment and robo-advisory platform integrated with banking.',
    targetCustomer: 'First-time investors, passive investment seekers',
    keyFeatures: ['Auto-invest', 'portfolio rebalancing', 'goal-based investing', 'round-up investments'],
    coreDataAssets: 'Investment preferences, risk profiles, portfolio performance, savings capacity signals',
    category: 'Wealth',
    color: '#fbbf24',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING'
  },
  // COST CENTER
  {
    id: 'prod_6',
    name: 'FraudShield',
    description: 'Real-time fraud detection and transaction monitoring with ML-based anomaly detection.',
    targetCustomer: 'Risk and fraud operations team',
    keyFeatures: ['Real-time scoring', 'case management', 'rule engine', 'false positive optimization', 'SAR filing'],
    coreDataAssets: 'Transaction patterns, fraud labels, device fingerprints, behavioral biometrics, alert history',
    category: 'Risk',
    color: '#f87171',
    mainCategory: 'COST_CENTER',
    customerType: 'INTERNAL'
  },
  {
    id: 'prod_7',
    name: 'KYCFlow',
    description: 'Digital identity verification and customer onboarding orchestration.',
    targetCustomer: 'Compliance team (internal), new customers (external)',
    keyFeatures: ['Document OCR', 'liveness detection', 'watchlist screening', 'risk rating', 'periodic refresh'],
    coreDataAssets: 'Identity documents, verification results, risk scores, screening hits, onboarding funnel metrics',
    category: 'Compliance',
    color: '#60a5fa',
    mainCategory: 'COST_CENTER',
    customerType: 'HYBRID'
  },
  {
    id: 'prod_8',
    name: 'SupportHub',
    description: 'Omnichannel customer support platform with AI-assisted resolution.',
    targetCustomer: 'Customer support agents, service operations',
    keyFeatures: ['Ticket management', 'chat/voice/email routing', 'AI response suggestions', 'escalation workflows', 'CSAT tracking'],
    coreDataAssets: 'Ticket history, resolution times, customer sentiment, common issues, agent performance',
    category: 'Support',
    color: '#818cf8',
    mainCategory: 'COST_CENTER',
    customerType: 'INTERNAL'
  },
  {
    id: 'prod_9',
    name: 'ComplianceOS',
    description: 'Regulatory compliance management and reporting automation.',
    targetCustomer: 'Compliance officers, legal team, audit',
    keyFeatures: ['Regulatory calendar', 'policy management', 'audit trails', 'automated reporting', 'change tracking'],
    coreDataAssets: 'Regulatory requirements, compliance status, audit findings, policy versions, exception logs',
    category: 'Compliance',
    color: '#e879f9',
    mainCategory: 'COST_CENTER',
    customerType: 'INTERNAL'
  },
  {
    id: 'prod_10',
    name: 'DataVault',
    description: 'Customer data platform with unified profiles and analytics.',
    targetCustomer: 'Product teams, marketing, data analysts',
    keyFeatures: ['360 customer view', 'segmentation', 'event tracking', 'data quality monitoring', 'consent management'],
    coreDataAssets: 'Unified customer profiles, behavioral events, segment definitions, data lineage',
    category: 'Data',
    color: '#a3a3a3',
    mainCategory: 'COST_CENTER',
    customerType: 'INTERNAL'
  }
];
