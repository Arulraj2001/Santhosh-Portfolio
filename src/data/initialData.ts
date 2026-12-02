import {
  SiteSettings,
  Profile,
  Metric,
  Client,
  LiveClient,
  AdCampaign,
  PortfolioSectionId,
  Project,
  WorkProcessStep,
  Experience,
  Education,
  Skill,
  ThemePreset,
  ThemeColors
} from '../types';

export const THEME_PRESETS: Record<ThemePreset, { name: string; colors: ThemeColors }> = {
  'crimson-noir': {
    name: 'Crimson Noir (Default)',
    colors: {
      primary: '#D80027',
      neutral: '#09090B',
      surface: '#121216',
      surfaceElevated: '#18181F',
      border: '#27272A',
      textPrimary: '#FAFAFA',
      textSecondary: '#A1A1AA',
      textMuted: '#9E9EA7'
    }
  },
  'obsidian-emerald': {
    name: 'Obsidian Emerald',
    colors: {
      primary: '#10B981',
      neutral: '#060A08',
      surface: '#0D1410',
      surfaceElevated: '#141E19',
      border: '#1F2E25',
      textPrimary: '#F0FDF4',
      textSecondary: '#A7F3D0',
      textMuted: '#9CA3AF'
    }
  },
  'cyberpunk-amber': {
    name: 'Cyberpunk Amber',
    colors: {
      primary: '#F59E0B',
      neutral: '#0C0A07',
      surface: '#17130B',
      surfaceElevated: '#211B0E',
      border: '#332915',
      textPrimary: '#FFFBEB',
      textSecondary: '#FDE68A',
      textMuted: '#A3A3A3'
    }
  },
  'electric-cobalt': {
    name: 'Electric Cobalt',
    colors: {
      primary: '#3B82F6',
      neutral: '#080A10',
      surface: '#0F1420',
      surfaceElevated: '#171E2E',
      border: '#232D42',
      textPrimary: '#EFF6FF',
      textSecondary: '#BFDBFE',
      textMuted: '#9CA3AF'
    }
  },
  'titanium-minimal': {
    name: 'Titanium Minimalist',
    colors: {
      primary: '#E4E4E7',
      neutral: '#09090B',
      surface: '#141418',
      surfaceElevated: '#1C1C22',
      border: '#2E2E36',
      textPrimary: '#FFFFFF',
      textSecondary: '#D4D4D8',
      textMuted: '#A1A1AA'
    }
  },
  'custom': {
    name: 'Custom Palette',
    colors: {
      primary: '#D80027',
      neutral: '#09090B',
      surface: '#121216',
      surfaceElevated: '#18181F',
      border: '#27272A',
      textPrimary: '#FAFAFA',
      textSecondary: '#A1A1AA',
      textMuted: '#9E9EA7'
    }
  }
};

export const initialSectionContent = {
  heroBadge: 'Proven Impact',
  heroCtaPrimary: 'View Selected Work',
  heroCtaSecondary: 'Work Together',
  clientsBadge: 'Clients Worked With • Portfolio',
  clientsTitle: '22+ Brands Worked With & Scaled',
  clientsSubtitle: 'Verified track record managing digital growth, organic reach, and paid campaigns for regional & national enterprises across South India.',
  liveClientsBadge: 'Currently Working With • Live Clients',
  liveClientsTitle: 'Active Engagements & Retainers',
  liveClientsSubtitle: "High-growth brands actively scaling performance marketing pipelines, lead funnels, and algorithmic organic reach under Santhosh's management right now.",
  campaignsBadge: 'Meta Ads Manager • Verified Results',
  campaignsTitle: 'Live Campaign Performance & ROI',
  campaignsSubtitle: 'Real Ad Manager numbers across Lead Generation, Messaging Conversations, and Direct Call-Placed campaigns.',
  projectsBadge: 'Proven Conversion Results',
  projectsTitle: 'Selected Case Studies',
  processBadge: 'Strategic Execution',
  processTitle: 'Work Process',
  processSubtitle: 'A disciplined, data-first roadmap refined across 100+ paid advertising campaigns and 20 multi-industry brands.',
  processQuote: "Data-driven marketing isn't just about spending budget — it's about engineering predictable, scalable revenue.",
  processQuoteAuthor: 'Santhosh S',
  skillsBadge: 'Career Trajectory & Technical Mastery',
  skillsTitle: 'Experience & Skills',
  contactBadge: "Let's Build Something High-Growth",
  contactTitle: "Let's Work Together",
  contactSubtitle: 'Currently open for performance marketing campaigns, brand scaling, agency retainers, and high-growth opportunities.',
  contactLiveAdLabel: 'LIVE AD ENGINE // ROAS: 4.2x'
};

export const DEFAULT_SECTION_ORDER: PortfolioSectionId[] = [
  'hero',
  'live-clients',
  'clients',
  'ad-campaigns',
  'projects',
  'process',
  'experience',
  'skills',
  'education',
  'contact'
];

export const initialSiteSettings: SiteSettings = {
  id: 'current_settings',
  activeTheme: 'crimson-noir',
  customColors: THEME_PRESETS['crimson-noir'].colors,
  typographyPreset: 'outfit-geist',
  fxSettings: {
    enable3D: true,
    particleDensity: 'medium',
    cardTilt: true,
    marqueeSpeed: 35
  },
  showExperience: true,
  showLiveClients: true,
  showAdCampaigns: true,
  sectionOrder: DEFAULT_SECTION_ORDER,
  sectionContent: initialSectionContent
};

export const initialProfile: Profile = {
  id: 'santhosh_profile',
  name: 'SANTHOSH S',
  title: 'Digital Marketing Executive',
  tagline: 'Driving quantifiable business growth through high-precision Meta Ads, algorithmic organic reach, and full-funnel digital strategy.',
  email: 'santhos2101@gmail.com',
  phone: '+91 9597193371',
  location: 'Namakkal, Tamil Nadu, India',
  avatarUrl: '/assets/santhosh1.png',
  resumeUrl: '#',
  availableStatus: 'AVAILABLE FOR FREELANCE & FULL-TIME',
  socialLinks: {
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com',
    youtube: 'https://youtube.com',
    facebook: 'https://facebook.com',
    whatsapp: 'https://wa.me/919597193371'
  }
};

export const initialMetrics: Metric[] = [
  { id: '1', label: 'EXPERIENCE', value: '1+ YR', sublabel: 'Digital Marketing & Training', orderIndex: 0 },
  { id: '2', label: 'MANAGED BRANDS', value: '20+', sublabel: 'Across Instagram, FB & LinkedIn', orderIndex: 1 },
  { id: '3', label: 'CAMPAIGNS RUN', value: '100+', sublabel: 'Meta Ads & Lead Gen Funnels', orderIndex: 2 },
  { id: '4', label: 'AVERAGE ROAS', value: '4.2X', sublabel: 'Performance Ad Optimizations', orderIndex: 3 }
];

export const initialClients: Client[] = [
  { id: 'c1', name: 'Mayil Mark', logoUrl: '/assets/clients/1.png', category: 'Traditional Spices & Foods', featured: true, orderIndex: 0 },
  { id: 'c2', name: 'Insta Magic', logoUrl: '/assets/clients/2.png', category: 'Instant Food Products', featured: true, orderIndex: 1 },
  { id: 'c3', name: 'Nithara Coffee', logoUrl: '/assets/clients/3.png', category: 'Artisan Coffee Roasters', featured: true, orderIndex: 2 },
  { id: 'c4', name: 'KPR Quality Foods', logoUrl: '/assets/clients/4.png', category: 'Healthy Food Products', featured: true, orderIndex: 3 },
  { id: 'c5', name: 'Cream Centre', logoUrl: '/assets/clients/5.png', category: 'Veg Fine Dine Salem', featured: true, orderIndex: 4 },
  { id: 'c6', name: 'CJ Pallazzio', logoUrl: '/assets/clients/6.png', category: 'Luxury Hotel & Banquets', featured: true, orderIndex: 5 },
  { id: 'c7', name: 'SKV', logoUrl: '/assets/clients/7.png', category: 'Educational / Retail', featured: true, orderIndex: 6 },
  { id: 'c8', name: 'Pristine True Health', logoUrl: '/assets/clients/8.png', category: 'Healthcare & Wellness', featured: true, orderIndex: 7 },
  { id: 'c9', name: 'Pristine Health Nutrition', logoUrl: '/assets/clients/9.png', category: 'Healthcare & Wellness', featured: true, orderIndex: 8 },
  { id: 'c10', name: 'SMB', logoUrl: '/assets/clients/10.png', category: 'Food Enterprise', featured: true, orderIndex: 9 },
  { id: 'c11', name: 'Tastee Masala', logoUrl: '/assets/clients/11.png', category: 'Spices & Seasonings', featured: true, orderIndex: 10 },
  { id: 'c12', name: 'SMB Bakery', logoUrl: '/assets/clients/12.png', category: 'Bakery & Confectionery', featured: true, orderIndex: 11 },
  { id: 'c13', name: 'Tarani Soaps', logoUrl: '/assets/clients/13.png', category: 'FMCG & Personal Care', featured: true, orderIndex: 12 },
  { id: 'c14', name: 'HR', logoUrl: '/assets/clients/14.png', category: 'Corporate Services', featured: true, orderIndex: 13 },
  { id: 'c15', name: 'Siruvaani', logoUrl: '/assets/clients/15.png', category: 'Restaurant & Dining', featured: true, orderIndex: 14 },
  { id: 'c16', name: 'The Zen Park', logoUrl: '/assets/clients/16.png', category: 'Hospitality & Leisure', featured: true, orderIndex: 15 },
  { id: 'c17', name: 'Hotel Chenthur Park', logoUrl: '/assets/clients/17.png', category: 'Hotels & Resorts', featured: true, orderIndex: 16 },
  { id: 'c18', name: 'The Arcadia Hotel Supplies', logoUrl: '/assets/clients/18.png', category: 'B2B Hospitality', featured: true, orderIndex: 17 },
  { id: 'c19', name: 'The Arcadia Boutique Hotel', logoUrl: '/assets/clients/19.png', category: 'Luxury Stays', featured: true, orderIndex: 18 },
  { id: 'c20', name: 'The Arcadia', logoUrl: '/assets/clients/20.png', category: 'Hospitality & Banquets', featured: true, orderIndex: 19 },
  { id: 'c21', name: 'Vanaalayam Retreat', logoUrl: '/assets/clients/21.png', category: 'Eco Resort & Wellness', featured: true, orderIndex: 20 },
  { id: 'c22', name: 'Cibo Fine Dining', logoUrl: '/assets/clients/22.png', category: 'Culinary Experiences', featured: true, orderIndex: 21 }
];

export const initialLiveClients: LiveClient[] = [
  {
    id: 'lc1',
    name: 'Salem Horizon Properties',
    logoUrl: '/assets/clients/14.png',
    category: 'Real Estate Developer',
    status: 'Active Meta Ads Retainer',
    deliverables: 'Laser-Targeted Lead Generation & High-Intent WhatsApp Funnels',
    impactMetric: '180+ Leads/mo',
    featured: true,
    orderIndex: 0
  },
  {
    id: 'lc2',
    name: 'Vibe Retail & FMCG',
    logoUrl: '/assets/clients/1.png',
    category: 'E-Commerce & Retail',
    status: 'Active Campaign Scaling',
    deliverables: 'Performance Marketing, Dynamic Creative Testing & Catalog Sales',
    impactMetric: '5.2x ROAS',
    featured: true,
    orderIndex: 1
  },
  {
    id: 'lc3',
    name: 'The Grand Heritage Stays',
    logoUrl: '/assets/clients/19.png',
    category: 'Hospitality & Leisure',
    status: 'Ongoing Growth Retainer',
    deliverables: 'Social Media Management, Viral Reels & Direct Booking Conversions',
    impactMetric: '+240% Reach',
    featured: true,
    orderIndex: 2
  }
];

export const initialAdCampaigns: AdCampaign[] = [
  {
    id: 'b1f3a410-1001-4a00-9000-000000000001',
    adType: 'lead',
    title: 'Real Estate Revenue Funnel',
    businessType: 'Real Estate Business',
    location: 'Namakkal',
    adSpend: '₹12,000 (incl. GST)',
    primaryResultLabel: 'Total Leads',
    primaryResultValue: '~150 Leads',
    costPerResult: '₹15 Min – ₹53 Max CPL',
    secondaryOutcomeLabel: 'Revenue Generated',
    secondaryOutcomeValue: '₹6,00,000',
    reachOrImpressions: '155,722 Reach • 404,584 Impr.',
    highlights: [
      'Real estate business based in Namakkal',
      'Spent ₹12,000 (including GST) generating ~150 leads',
      'Minimum CPL ₹15 & Maximum CPL ₹53',
      'Generated ~₹6,00,000 in client revenue (50x return)'
    ],
    proofImageUrl: '/assets/campaigns/lead-real-estate-1.jpg',
    featured: true,
    orderIndex: 0
  },
  {
    id: 'b1f3a410-1001-4a00-9000-000000000002',
    adType: 'lead',
    title: 'High-Ticket CPL Scale-Down',
    businessType: 'Real Estate Business',
    location: 'Namakkal',
    adSpend: '20-Day Sprint',
    primaryResultLabel: 'Quality Leads',
    primaryResultValue: '300+ Leads',
    costPerResult: '₹35–45 → < ₹10 CPL',
    secondaryOutcomeLabel: 'Confirmed Bookings',
    secondaryOutcomeValue: '4 × ₹40 Lakhs',
    reachOrImpressions: '20 Days Execution • High Intent',
    highlights: [
      'Reduced CPL from ₹35–₹45 down to below ₹10 (₹10.21)',
      'Generated 300+ quality leads within 20 days',
      'Improved lead qualification resulting in higher conversions',
      'Secured 4 bookings valued at ₹40 Lakhs each (₹1.6 Cr total)'
    ],
    proofImageUrl: '/assets/campaigns/lead-real-estate-2.jpg',
    featured: true,
    orderIndex: 1
  },
  {
    id: 'b1f3a410-1001-4a00-9000-000000000003',
    adType: 'lead',
    title: 'Drone Licensing Acquisition',
    businessType: 'Drone Licensing Service',
    location: 'Namakkal',
    adSpend: '₹63,000 (incl. GST)',
    primaryResultLabel: 'Total Leads',
    primaryResultValue: '~1,400 Leads',
    costPerResult: '₹5 Min – ₹150 Max CPL',
    secondaryOutcomeLabel: 'Revenue Generated',
    secondaryOutcomeValue: '₹4,40,000',
    reachOrImpressions: '1.44M Reach • 2.34M Impr.',
    highlights: [
      'Drone licensing service business based in Namakkal',
      'Spent ₹63,000 (including GST) generating ~1,400 leads',
      'Lowest CPL reached ₹5 (max ₹150 across test segments)',
      'Generated approximately ₹4,40,000 in direct revenue'
    ],
    proofImageUrl: '/assets/campaigns/lead-drone-3.jpg',
    featured: true,
    orderIndex: 2
  },
  {
    id: 'b1f3a410-1001-4a00-9000-000000000004',
    adType: 'message',
    title: 'Store Promo Messaging Funnel',
    businessType: 'Retail & Engagement',
    location: 'Namakkal',
    adSpend: '₹6,976.55 Total',
    primaryResultLabel: 'Conversations',
    primaryResultValue: '343 Msgs',
    costPerResult: '₹20.34 Avg / Msg',
    secondaryOutcomeLabel: 'Top Reach Ad',
    secondaryOutcomeValue: '49,575 Reach',
    reachOrImpressions: 'Lowest ₹13.57 • High 147 Msgs',
    highlights: [
      'Message Ad 3: 72 conversations at lowest ₹13.57 per result',
      'Store Promotion 2: highest volume 147 conversations @ ₹20.41',
      'Store Promotion: highest reach 49,575 with 124 conversations',
      'Overall: 343 conversations on ₹6,976.55 spend (₹20.34 avg)'
    ],
    proofImageUrl: '/assets/campaigns/message-store-4.jpg',
    featured: true,
    orderIndex: 3
  },
  {
    id: 'b1f3a410-1001-4a00-9000-000000000005',
    adType: 'call',
    title: 'Weekend Buffet Call Rush',
    businessType: 'The Zen Park Hospitality',
    location: '2-Day Rapid Burst',
    adSpend: '₹600',
    primaryResultLabel: 'Calls Placed',
    primaryResultValue: '21 Calls',
    costPerResult: '₹28.57 / Call',
    secondaryOutcomeLabel: 'Short-Period Reach',
    secondaryOutcomeValue: '10,355 People',
    reachOrImpressions: '12,863 Impressions in 2 Days',
    highlights: [
      'Generated 21 direct calls within just 2 days',
      'Achieved cost per call of ₹28.57 on ₹600 ad spend',
      'Reached 10,355 people with 12,863 impressions rapidly',
      'Immediate buyer call velocity proving strong offer-market fit'
    ],
    proofImageUrl: '/assets/campaigns/call-zenpark-6.jpg',
    featured: true,
    orderIndex: 4
  },
  {
    id: 'b1f3a410-1001-4a00-9000-000000000006',
    adType: 'call',
    title: 'Parotta, Biryani & Nov Offer Calls',
    businessType: 'Siruvaani Dining',
    location: 'Coimbatore & Region',
    adSpend: '₹2,771.57 Combined',
    primaryResultLabel: 'Total Calls Placed',
    primaryResultValue: '98 Calls',
    costPerResult: '₹12.43 Best / Call',
    secondaryOutcomeLabel: 'Peak Offer Reach',
    secondaryOutcomeValue: '65,688 Reach',
    reachOrImpressions: 'Parotta: 37 • Biryani: 24 • Nov: 37',
    highlights: [
      'Parotta Leads: highest efficiency 37 calls @ ₹12.43/call',
      'CBE Biryani campaign: 24 calls at ₹22.74 per call',
      'November Offer campaign: highest reach 65,688 with 37 calls',
      'Dual-win balancing lowest CPA (Parotta) & max reach (Nov Offer)'
    ],
    proofImageUrl: '/assets/campaigns/call-siruvaani-5.jpg',
    featured: true,
    orderIndex: 5
  }
];

export const initialProjects: Project[] = [
  {
    id: 'p1',
    title: 'High-Intent Real Estate Lead Generation Funnel',
    clientName: 'Premier Real Estate Brands',
    category: 'Performance Marketing',
    description: 'Designed and deployed targeted Meta Ad lead generation funnels with localized vernacular hooks, custom lookalike audiences, and automated WhatsApp CRM routing.',
    metrics: { roas: '5.2x', leads: '1,450+', cpa: '₹140', ctr: '4.6%' },
    tags: ['Meta Ads', 'Lead Generation', 'Real Estate', 'CRM Funnel'],
    coverUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
    linkUrl: '#',
    featured: true,
    orderIndex: 0
  },
  {
    id: 'p2',
    title: 'Hospitality Brand Scaling & Omnichannel Presence',
    clientName: 'The Zen Park & Luxury Hotels',
    category: 'Brand & Social Media Management',
    description: 'Spearheaded organic and paid social growth across Instagram, FB and YouTube. Executed influencer collabs, dynamic video reels, and local search discovery.',
    metrics: { roas: '3.8x', leads: '850+ Bookings', cpa: '₹220', ctr: '3.9%' },
    tags: ['Social Media', 'Brand Management', 'Hospitality', 'Content Strategy'],
    coverUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
    linkUrl: '#',
    featured: true,
    orderIndex: 1
  },
  {
    id: 'p3',
    title: 'FMCG Regional Market Domination & Engagement',
    clientName: 'Tarani Soaps & Tastee Masala',
    category: 'E-commerce & Retail Growth',
    description: 'Built data-driven keyword strategies and visual campaigns targeting retail buyers and families, boosting month-on-month engagement by 180% and brand recall across South India.',
    metrics: { roas: '4.4x', leads: '2.5M Reach', cpa: '₹0.12 CPR', ctr: '4.1%' },
    tags: ['Brand Awareness', 'Keyword SEO', 'FMCG Marketing', 'Audience Growth'],
    coverUrl: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=1200&q=80',
    linkUrl: '#',
    featured: true,
    orderIndex: 2
  }
];

export const initialWorkProcess: WorkProcessStep[] = [
  {
    id: 'wp1',
    stepNumber: '01',
    title: 'DISCOVER & AUDIT',
    description: 'Deep competitor benchmark analysis, historical campaign audit, buyer persona profiling, and search intent keyword research.',
    icon: 'search',
    orderIndex: 0
  },
  {
    id: 'wp2',
    stepNumber: '02',
    title: 'IDEATE & STRATEGIZE',
    description: 'Crafting high-converting ad angles, content calendars, messaging hooks, and data-backed channel distribution plans.',
    icon: 'lightbulb',
    orderIndex: 1
  },
  {
    id: 'wp3',
    stepNumber: '03',
    title: 'DESIGN & PRODUCE',
    description: 'Creating high-impact visual creatives, ad copy that stops the scroll, conversion landing pages, and tracking pixel setups.',
    icon: 'pen-tool',
    orderIndex: 2
  },
  {
    id: 'wp4',
    stepNumber: '04',
    title: 'OPTIMIZE & TEST',
    description: 'Rigorous A/B creative testing, budget reallocation to winning ad sets, negative keyword filtering, and CPA minimization.',
    icon: 'sliders',
    orderIndex: 3
  },
  {
    id: 'wp5',
    stepNumber: '05',
    title: 'SCALE & REPORT',
    description: 'Aggressive budget scaling on proven winners, weekly transparent ROAS reporting, and continuous customer retention loops.',
    icon: 'trending-up',
    orderIndex: 4
  }
];

export const initialExperiences: Experience[] = [
  {
    id: 'exp1',
    role: 'Digital Marketing Executive',
    company: 'Threesixty Creative Networks',
    location: 'Bangalore',
    period: '2025 – 2026',
    bullets: [
      'Managed the social media presence of 20 brands across Instagram, Facebook, and LinkedIn, maintaining consistent brand voice and content calendars.',
      'Planned, executed, and optimized paid advertising campaigns (Meta Ads) to generate quality leads and improve audience engagement.',
      'Analyzed campaign performance metrics using Google Analytics and Semrush to evaluate effectiveness and identify opportunities for optimization.',
      'Conducted extensive keyword research and competitor analysis to support digital marketing and content strategies.',
      'Supported organic content marketing, brand positioning, personal branding, and social media growth initiatives.'
    ],
    orderIndex: 0
  },
  {
    id: 'exp2',
    role: 'Digital Marketing (Live Projects)',
    company: 'Real Estate Brands',
    location: 'Tamil Nadu / Karnataka',
    period: '2024 – 2025',
    bullets: [
      'Executed performance marketing campaigns on live projects for premier real estate developers.',
      'Ran laser-targeted Meta Ads campaigns generating high-intent qualified leads and optimizing cost-per-acquisition (CPA).'
    ],
    orderIndex: 1
  },
  {
    id: 'exp3',
    role: 'HC & Insurance Operations Associate',
    company: 'NTT DATA',
    location: 'Coimbatore',
    period: '2022 – 2024',
    bullets: [
      'Performed accurate data entry and data management while handling sensitive provider information per strict compliance standards.',
      'Strengthened analytical communication, documentation, task prioritization, and cross-functional team collaboration skills.'
    ],
    orderIndex: 2
  }
];

export const initialEducation: Education[] = [
  {
    id: 'edu1',
    degree: 'Master of Commerce (M.Com) – International Business',
    institution: 'Hindusthan College of Arts and Science',
    location: 'Coimbatore',
    period: '2020 – 2022',
    isCertification: false,
    orderIndex: 0
  },
  {
    id: 'edu2',
    degree: 'Bachelor of Commerce (B.Com)',
    institution: 'Kings College of Arts and Sciences',
    location: 'Namakkal',
    period: '2017 – 2020',
    isCertification: false,
    orderIndex: 1
  },
  {
    id: 'edu3',
    degree: 'Digital Marketing Certification Course',
    institution: 'Liveware Institute',
    location: 'Salem',
    period: '2024',
    isCertification: true,
    orderIndex: 2
  }
];

export const initialSkills: Skill[] = [
  // Digital Marketing
  { id: 's1', category: 'Digital Marketing', name: 'Social Media Marketing', proficiency: 95, orderIndex: 0 },
  { id: 's2', category: 'Digital Marketing', name: 'Performance Marketing', proficiency: 92, orderIndex: 1 },
  { id: 's3', category: 'Digital Marketing', name: 'Meta Ads (FB & Insta)', proficiency: 96, orderIndex: 2 },
  { id: 's4', category: 'Digital Marketing', name: 'Lead Generation', proficiency: 94, orderIndex: 3 },
  { id: 's5', category: 'Digital Marketing', name: 'Organic Content Marketing', proficiency: 90, orderIndex: 4 },
  { id: 's6', category: 'Digital Marketing', name: 'Personal Branding', proficiency: 88, orderIndex: 5 },
  { id: 's7', category: 'Digital Marketing', name: 'Competitor Analysis', proficiency: 92, orderIndex: 6 },
  { id: 's8', category: 'Digital Marketing', name: 'Campaign Performance Analysis', proficiency: 93, orderIndex: 7 },
  // Tools & Analytics
  { id: 's9', category: 'Tools & Analytics', name: 'Google Analytics 4', proficiency: 90, orderIndex: 8 },
  { id: 's10', category: 'Tools & Analytics', name: 'Google Keyword Planner', proficiency: 92, orderIndex: 9 },
  { id: 's11', category: 'Tools & Analytics', name: 'Semrush', proficiency: 86, orderIndex: 10 },
  { id: 's12', category: 'Tools & Analytics', name: 'Ubersuggest', proficiency: 88, orderIndex: 11 },
  // Content & Website
  { id: 's13', category: 'Content & Website', name: 'Canva', proficiency: 95, orderIndex: 12 },
  { id: 's14', category: 'Content & Website', name: 'Adobe Creative Tools', proficiency: 82, orderIndex: 13 },
  { id: 's15', category: 'Content & Website', name: 'WordPress', proficiency: 85, orderIndex: 14 },
  { id: 's16', category: 'Content & Website', name: 'Wix', proficiency: 88, orderIndex: 15 }
];

