import { Product } from '../models/product.model';

const colors = ['#4ade80', '#60a5fa', '#fbbf24', '#f87171', '#a78bfa', '#f472b6', '#22d3ee', '#94a3b8'];

export const initialProducts: Product[] = [
  // PROFIT CENTER
  {
    id: 'prod_p01',
    name: 'Deposit & Withdrawal',
    description: 'Core cash-in/cash-out functionality via bank transfer, ATM, and cash agents.',
    keyFeatures: ['Bank transfer deposit', 'ATM withdrawal', 'cash agent network', 'real-time balance update', 'withdrawal limits'],
    coreDataAssets: 'Deposit frequency, withdrawal patterns, preferred channels, limit utilization',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING',
    color: colors[0]
  },
  {
    id: 'prod_p02',
    name: 'Domestic Transfer',
    description: 'Money transfer to other bank accounts within country.',
    keyFeatures: ['Instant transfer', 'scheduled transfer', 'favorite recipients', 'transfer limits', 'fee calculation'],
    coreDataAssets: 'Transfer volume, recipient patterns, transfer frequency, fee revenue',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING',
    color: colors[1]
  },
  {
    id: 'prod_p03',
    name: 'International Remittance',
    description: 'Cross-border money transfer with FX conversion.',
    keyFeatures: ['Multi-currency support', 'FX rate display', 'beneficiary management', 'transfer tracking', 'compliance checks'],
    coreDataAssets: 'Corridor volumes, FX margins, recipient countries, compliance flags',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING',
    color: colors[2]
  },
  {
    id: 'prod_p04',
    name: 'Bill Payment',
    description: 'Utility and merchant bill payments with biller network.',
    keyFeatures: ['Biller directory', 'bill scanning', 'auto-pay scheduling', 'payment reminders', 'receipt storage'],
    coreDataAssets: 'Biller popularity, payment frequency, auto-pay adoption, failed payment rates',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING',
    color: colors[3]
  },
  {
    id: 'prod_p05',
    name: 'QR Payment',
    description: 'Scan-to-pay and generate QR for merchant and P2P payments.',
    keyFeatures: ['QR scan', 'QR generate', 'merchant payments', 'P2P payments', 'payment confirmation'],
    coreDataAssets: 'QR transaction volume, merchant vs P2P ratio, average ticket size',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING',
    color: colors[4]
  },
  {
    id: 'prod_p06',
    name: 'Card Issuing (Debit)',
    description: 'Physical and virtual debit card issuance and management.',
    keyFeatures: ['Card activation', 'PIN management', 'card lock/unlock', 'spending limits', 'card replacement'],
    coreDataAssets: 'Cards issued, activation rate, card usage frequency, replacement reasons',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING',
    color: colors[5]
  },
  {
    id: 'prod_p07',
    name: 'Virtual Card (Prepaid)',
    description: 'Instant virtual prepaid cards for online transactions.',
    keyFeatures: ['Instant generation', 'single-use option', 'spending limits', 'merchant lock', 'expiry management'],
    coreDataAssets: 'Virtual card creation rate, usage patterns, merchant categories, fraud rates',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING',
    color: colors[6]
  },
  {
    id: 'prod_p08',
    name: 'Personal Loan',
    description: 'Unsecured personal loan with instant decisioning.',
    keyFeatures: ['Loan application', 'credit scoring', 'instant approval', 'disbursement', 'repayment schedule'],
    coreDataAssets: 'Application volume, approval rate, loan amounts, default rates, repayment behavior',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING',
    color: colors[7]
  },
  {
    id: 'prod_p09',
    name: 'Buy Now Pay Later',
    description: 'Installment payment option at checkout.',
    keyFeatures: ['Merchant integration', 'installment plans', 'payment reminders', 'early payoff', 'late fee calculation'],
    coreDataAssets: 'BNPL adoption, merchant categories, repayment rates, average order value',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING',
    color: colors[0]
  },
  {
    id: 'prod_p10',
    name: 'Cashback & Rewards',
    description: 'Transaction-based cashback and points earning system.',
    keyFeatures: ['Cashback calculation', 'points earning', 'reward tiers', 'redemption options', 'campaign management'],
    coreDataAssets: 'Cashback payouts, points earned/redeemed, tier distribution, campaign performance',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING',
    color: colors[1]
  },
  {
    id: 'prod_p11',
    name: 'Savings Account (Goal-based)',
    description: 'Interest-bearing savings with goal tracking.',
    keyFeatures: ['Goal creation', 'auto-transfer rules', 'interest calculation', 'goal progress', 'withdrawal rules'],
    coreDataAssets: 'Savings balance, goal completion rates, interest paid, auto-transfer adoption',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING',
    color: colors[2]
  },
  {
    id: 'prod_p12',
    name: 'Investment (Mutual Fund)',
    description: 'Mutual fund purchase and portfolio management.',
    keyFeatures: ['Fund catalog', 'risk profiling', 'buy/sell', 'portfolio view', 'performance tracking'],
    coreDataAssets: 'AUM, fund popularity, transaction volume, investor risk profiles',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING',
    color: colors[3]
  },
  {
    id: 'prod_p13',
    name: 'Insurance Marketplace',
    description: 'Insurance product catalog and purchase flow.',
    keyFeatures: ['Product comparison', 'instant purchase', 'policy management', 'claims initiation'],
    coreDataAssets: 'Policy sales, product mix, claim rates, premium revenue',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING',
    color: colors[4]
  },
  {
    id: 'prod_p14',
    name: 'Subscription Management',
    description: 'Track and manage recurring subscriptions.',
    keyFeatures: ['Auto-detection', 'subscription list', 'spend summary', 'cancellation reminders', 'price alerts'],
    coreDataAssets: 'Detected subscriptions, total subscription spend, cancellation actions',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING',
    color: colors[5]
  },
  {
    id: 'prod_p15',
    name: 'Spending Insights',
    description: 'Transaction categorization and spending analytics.',
    keyFeatures: ['Auto-categorization', 'monthly summary', 'category breakdown', 'spending trends', 'budget alerts'],
    coreDataAssets: 'Category accuracy, user corrections, budget adoption, alert engagement',
    mainCategory: 'PROFIT_CENTER',
    customerType: 'CUSTOMER_FACING',
    color: colors[6]
  },

  // COST CENTER
  {
    id: 'prod_c01',
    name: 'KYC & Onboarding',
    description: 'Identity verification and account opening flow.',
    keyFeatures: ['Document upload', 'OCR extraction', 'liveness check', 'watchlist screening', 'manual review queue'],
    coreDataAssets: 'Onboarding conversion, verification pass rates, drop-off points, review queue size',
    mainCategory: 'COST_CENTER',
    customerType: 'HYBRID',
    color: colors[0]
  },
  {
    id: 'prod_c02',
    name: 'Fraud Detection',
    description: 'Real-time transaction fraud scoring and alerting.',
    keyFeatures: ['Rule engine', 'ML scoring', 'alert generation', 'case management', 'block/allow actions'],
    coreDataAssets: 'Alert volume, false positive rate, fraud caught, fraud losses, model accuracy',
    mainCategory: 'COST_CENTER',
    customerType: 'INTERNAL',
    color: colors[1]
  },
  {
    id: 'prod_c03',
    name: 'Transaction Monitoring (AML)',
    description: 'Anti-money laundering transaction surveillance.',
    keyFeatures: ['Scenario-based monitoring', 'SAR filing', 'case investigation', 'regulatory reporting'],
    coreDataAssets: 'Alert volume, STR/SAR filed, investigation time, scenario hit rates',
    mainCategory: 'COST_CENTER',
    customerType: 'INTERNAL',
    color: colors[2]
  },
  {
    id: 'prod_c04',
    name: 'Dispute & Chargeback',
    description: 'Customer dispute handling and chargeback processing.',
    keyFeatures: ['Dispute submission', 'evidence collection', 'chargeback filing', 'status tracking', 'resolution'],
    coreDataAssets: 'Dispute volume, win rate, resolution time, chargeback costs, dispute reasons',
    mainCategory: 'COST_CENTER',
    customerType: 'HYBRID',
    color: colors[3]
  },
  {
    id: 'prod_c05',
    name: 'Customer Support Ticketing',
    description: 'Support ticket management and routing.',
    keyFeatures: ['Ticket creation', 'category routing', 'SLA tracking', 'escalation rules', 'resolution logging'],
    coreDataAssets: 'Ticket volume, resolution time, category distribution, CSAT scores, agent performance',
    mainCategory: 'COST_CENTER',
    customerType: 'INTERNAL',
    color: colors[4]
  },
  {
    id: 'prod_c06',
    name: 'Live Chat & Chatbot',
    description: 'In-app chat support with AI-assisted responses.',
    keyFeatures: ['Chatbot flow', 'human handoff', 'canned responses', 'conversation history', 'sentiment detection'],
    coreDataAssets: 'Chat volume, bot resolution rate, handoff rate, response time, satisfaction',
    mainCategory: 'COST_CENTER',
    customerType: 'HYBRID',
    color: colors[5]
  },
  {
    id: 'prod_c07',
    name: 'Push Notification',
    description: 'Mobile push notification delivery and management.',
    keyFeatures: ['Template management', 'segmentation', 'scheduling', 'delivery tracking', 'A/B testing'],
    coreDataAssets: 'Send volume, delivery rate, open rate, click-through, opt-out rate',
    mainCategory: 'COST_CENTER',
    customerType: 'INTERNAL',
    color: colors[6]
  },
  {
    id: 'prod_c08',
    name: 'Email Service',
    description: 'Transactional and marketing email delivery.',
    keyFeatures: ['Template builder', 'triggered emails', 'bulk campaigns', 'delivery monitoring', 'unsubscribe handling'],
    coreDataAssets: 'Email volume, delivery rate, open rate, bounce rate, spam complaints',
    mainCategory: 'COST_CENTER',
    customerType: 'INTERNAL',
    color: colors[7]
  },
  {
    id: 'prod_c09',
    name: 'SMS & OTP',
    description: 'SMS notifications and OTP delivery.',
    keyFeatures: ['OTP generation', 'SMS routing', 'delivery confirmation', 'retry logic', 'cost optimization'],
    coreDataAssets: 'SMS volume, delivery rate, OTP success rate, cost per message, vendor performance',
    mainCategory: 'COST_CENTER',
    customerType: 'INTERNAL',
    color: colors[0]
  },
  {
    id: 'prod_c10',
    name: 'In-App Notification Center',
    description: 'In-app message inbox and notification management.',
    keyFeatures: ['Message templates', 'read/unread tracking', 'deep linking', 'archival', 'priority levels'],
    coreDataAssets: 'Message volume, read rates, click-through, notification preferences',
    mainCategory: 'COST_CENTER',
    customerType: 'INTERNAL',
    color: colors[1]
  },
  {
    id: 'prod_c11',
    name: 'Card Control & Limits',
    description: 'Real-time card settings and spending controls.',
    keyFeatures: ['Lock/unlock', 'limit adjustment', 'merchant category blocks', 'geographic limits', 'transaction alerts'],
    coreDataAssets: 'Control usage, limit change frequency, block patterns, alert preferences',
    mainCategory: 'COST_CENTER',
    customerType: 'HYBRID',
    color: colors[2]
  },
  {
    id: 'prod_c12',
    name: 'Credit Decisioning Engine',
    description: 'Credit scoring and loan approval automation.',
    keyFeatures: ['Scorecard management', 'rule configuration', 'bureau integration', 'decision logging', 'override workflow'],
    coreDataAssets: 'Approval rates, score distribution, override rates, model performance, default correlation',
    mainCategory: 'COST_CENTER',
    customerType: 'INTERNAL',
    color: colors[3]
  },
  {
    id: 'prod_c13',
    name: 'Ledger & Core Banking',
    description: 'Account balance management and transaction ledger.',
    keyFeatures: ['Real-time balance', 'transaction posting', 'reconciliation', 'interest calculation', 'statement generation'],
    coreDataAssets: 'Transaction volume, posting latency, reconciliation breaks, ledger accuracy',
    mainCategory: 'COST_CENTER',
    customerType: 'INTERNAL',
    color: colors[4]
  },
  {
    id: 'prod_c14',
    name: 'Regulatory Reporting',
    description: 'Automated regulatory report generation.',
    keyFeatures: ['Report templates', 'data extraction', 'validation rules', 'submission tracking', 'audit trail'],
    coreDataAssets: 'Report types, submission deadlines, error rates, resubmission frequency',
    mainCategory: 'COST_CENTER',
    customerType: 'INTERNAL',
    color: colors[5]
  },
  {
    id: 'prod_c15',
    name: 'Internal Dashboard & Analytics',
    description: 'Business metrics dashboard for operations and management.',
    keyFeatures: ['Real-time metrics', 'custom reports', 'drill-down', 'alerting', 'export'],
    coreDataAssets: 'Dashboard usage, popular metrics, alert triggers, report exports',
    mainCategory: 'COST_CENTER',
    customerType: 'INTERNAL',
    color: colors[6]
  }
];
