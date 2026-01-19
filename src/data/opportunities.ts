import { Opportunity } from '@/types';

export const sampleOpportunities: Opportunity[] = [
  {
    id: '1',
    name: 'Startup India Seed Fund',
    type: 'grant',
    organizer: 'DPIIT, Government of India',
    description: 'Financial assistance for proof of concept, prototype development, product trials, market entry, and commercialization.',
    constraints: {
      stages: ['idea', 'mvp', 'early-revenue'],
      maxRevenue: '25-50L',
      requiresIncorporation: true,
    },
    deadline: '2025-03-31',
    fundingAmount: 'Up to ₹50 Lakhs',
    benefits: ['Grant funding', 'Government recognition', 'Mentorship access'],
    effortLevel: 'high',
    credibilityScore: 9,
    sourceUrl: 'https://seedfund.startupindia.gov.in/',
    lastVerifiedAt: '2025-01-15',
    isActive: true,
    applicationChecklist: [
      'DPIIT recognized startup certificate',
      'Business plan document',
      'Financial projections',
      'Team details',
      'Pitch deck'
    ],
    commonQuestions: [
      'What is your unique value proposition?',
      'What is your go-to-market strategy?',
      'How will you utilize the funds?'
    ],
    estimatedHours: 15
  },
  {
    id: '2',
    name: 'NASSCOM 10K Startups',
    type: 'fellowship',
    organizer: 'NASSCOM',
    description: 'Deep engagement program for tech startups with mentorship, funding connects, and market access.',
    constraints: {
      sectors: ['SaaS', 'AI/ML', 'Fintech', 'Healthtech', 'Deeptech'],
      stages: ['mvp', 'early-revenue'],
      founderBackgrounds: ['professional', 'researcher'],
    },
    deadline: '2025-02-28',
    fundingAmount: 'Equity-free support + ₹10L credits',
    benefits: ['AWS/GCP credits', 'Investor connects', 'NASSCOM membership', 'Co-working space'],
    effortLevel: 'medium',
    credibilityScore: 8,
    sourceUrl: 'https://10000startups.com/',
    lastVerifiedAt: '2025-01-10',
    isActive: true,
    applicationChecklist: [
      'Product demo or MVP link',
      'Founder LinkedIn profiles',
      'Company registration docs',
      'Pitch video (3 min)'
    ],
    estimatedHours: 8
  },
  {
    id: '3',
    name: 'Smart India Hackathon',
    type: 'hackathon',
    organizer: 'Ministry of Education',
    description: 'National level hackathon to solve real-world problems faced by government and industry.',
    constraints: {
      stages: ['idea', 'mvp'],
      founderBackgrounds: ['student'],
    },
    deadline: '2025-02-15',
    fundingAmount: '₹1 Lakh prize',
    benefits: ['Government recognition', 'Implementation opportunity', 'Media coverage'],
    effortLevel: 'low',
    credibilityScore: 9,
    sourceUrl: 'https://www.sih.gov.in/',
    lastVerifiedAt: '2025-01-12',
    isActive: true,
    applicationChecklist: [
      'Team registration (max 6 members)',
      'Problem statement selection',
      'Initial solution proposal',
      'College verification'
    ],
    estimatedHours: 4
  },
  {
    id: '4',
    name: 'Atal Innovation Mission Grant',
    type: 'grant',
    organizer: 'NITI Aayog',
    description: 'Support for innovative startups building solutions in core sectors with high social impact.',
    constraints: {
      sectors: ['Healthtech', 'Agritech', 'Cleantech', 'Social Impact', 'Edtech'],
      stages: ['mvp', 'early-revenue'],
      requiresIncorporation: true,
      maxRevenue: '25-50L',
    },
    deadline: '2025-04-15',
    fundingAmount: 'Up to ₹30 Lakhs',
    benefits: ['Grant funding', 'Incubation support', 'Industry connects'],
    effortLevel: 'high',
    credibilityScore: 9,
    sourceUrl: 'https://aim.gov.in/',
    lastVerifiedAt: '2025-01-14',
    isActive: true,
    applicationChecklist: [
      'Detailed business plan',
      'Impact metrics definition',
      'Prototype/MVP demonstration',
      'Revenue model explanation',
      'Scale-up strategy'
    ],
    commonQuestions: [
      'What social impact will your solution create?',
      'How many beneficiaries can you reach in 3 years?'
    ],
    estimatedHours: 20
  },
  {
    id: '5',
    name: 'Google for Startups Accelerator India',
    type: 'fellowship',
    organizer: 'Google',
    description: '3-month accelerator for AI/ML startups with Google mentors and cloud credits.',
    constraints: {
      sectors: ['AI/ML', 'SaaS', 'Deeptech'],
      stages: ['mvp', 'early-revenue'],
      minTeamSize: 3,
    },
    deadline: '2025-03-01',
    fundingAmount: '$200K in Google Cloud credits',
    benefits: ['Google Cloud credits', '1:1 mentorship', 'Google workspace', 'Demo Day'],
    effortLevel: 'medium',
    credibilityScore: 10,
    sourceUrl: 'https://startup.google.com/accelerator/',
    lastVerifiedAt: '2025-01-16',
    isActive: true,
    applicationChecklist: [
      'Product demo with AI/ML component',
      'Technical architecture document',
      'Growth metrics (if any)',
      'Founder backgrounds'
    ],
    estimatedHours: 10
  },
  {
    id: '6',
    name: 'Karnataka Startup Grant',
    type: 'grant',
    organizer: 'Karnataka Startup Cell',
    description: 'State government grant for startups registered in Karnataka.',
    constraints: {
      states: ['Karnataka'],
      stages: ['idea', 'mvp', 'early-revenue'],
      requiresIncorporation: true,
    },
    deadline: '2025-03-30',
    fundingAmount: 'Up to ₹25 Lakhs',
    benefits: ['Grant funding', 'State recognition', 'Tax benefits'],
    effortLevel: 'medium',
    credibilityScore: 8,
    sourceUrl: 'https://startup.karnataka.gov.in/',
    lastVerifiedAt: '2025-01-11',
    isActive: true,
    applicationChecklist: [
      'Karnataka registration proof',
      'Business plan',
      'Team details',
      'Financial projections'
    ],
    estimatedHours: 12
  }
];
