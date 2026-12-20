export type PracticeArea = {
  slug: string;
  number: string;
  title: string;
  positioning: string;
  overview: string;
  services: string[];
  icon: 'policy' | 'building' | 'agriculture' | 'delivery' | 'water' | 'event' | 'data' | 'assessment' | 'climate';
};

export const practiceAreas: PracticeArea[] = [
  {
    slug: 'public-policy-governance',
    number: '01',
    title: 'Public Policy and Governance Reform',
    positioning: 'Policy that works after it leaves the Secretariat.',
    overview: 'Translate public mandates into implementable policy, institutions and programmes that respond to ground realities.',
    services: ['Policy research, drafting and regulatory impact assessment', 'Scheme design, convergence and outcome-based guidelines', 'Institutional strengthening and process re-engineering', 'Single-window and citizen-service redesign', 'Programme management units for ministries and missions'],
    icon: 'policy',
  },
  {
    slug: 'urban-planning-asset-monetisation',
    number: '02',
    title: 'Urban Planning, Design and Asset Monetisation',
    positioning: 'Find the highest public value in every place and asset.',
    overview: 'Plan, assess and unlock urban land and public assets without losing sight of access, resilience or public purpose.',
    services: ['Urban design and placemaking strategy', 'Municipal asset inventory and utilisation plans', 'Asset monetisation and PPP structuring', 'Land value capture and redevelopment frameworks', 'Municipal revenue augmentation and own-source revenue reform'],
    icon: 'building',
  },
  {
    slug: 'agriculture-rural-economy',
    number: '03',
    title: 'Agriculture and Rural Economy',
    positioning: 'Build stronger rural systems around farms, markets and people.',
    overview: 'Strengthen producer organisations, value chains and district programmes through practical data and field-led planning.',
    services: ['FPO strengthening and business planning', 'Value chain and post-harvest infrastructure planning', 'Scheme convergence and district agriculture plans', 'Farm data systems and beneficiary dashboards', 'Climate-resilient agriculture and water-use efficiency'],
    icon: 'agriculture',
  },
  {
    slug: 'tourism-destination-development',
    number: '04',
    title: 'Tourism and Destination Development',
    positioning: 'Turn attention into lasting destination value.',
    overview: 'Shape tourism resources, visitor experiences and community participation into durable destination systems.',
    services: ['Destination master plans and circuit strategy', 'Tourism resource mapping and monetisation', 'Wayfinding and visitor experience design', 'Detailed project reports for public schemes', 'Carrying capacity and sustainability planning'],
    icon: 'delivery',
  },
  {
    slug: 'lakes-water-body-rejuvenation',
    number: '05',
    title: 'Lakes and Water Body Rejuvenation',
    positioning: 'Restore function, not only appearance.',
    overview: 'Assess catchments and hydrology, address pollution sources and design lake systems that remain healthy over time.',
    services: ['Bathymetry, catchment and water quality studies', 'Inflow treatment and de-silting design', 'Constructed wetlands and bio-remediation', 'Lakefront urban design and revenue models', 'Operations, monitoring and stewardship frameworks'],
    icon: 'water',
  },
  {
    slug: 'mass-gathering-event-management',
    number: '06',
    title: 'Mass Gathering and Cultural Event Resource Management',
    positioning: 'Prepare people and resources for moments when demand peaks.',
    overview: 'Map facilities, close operational gaps and monitor delivery across routes, venues and changing crowd conditions.',
    services: ['Facility mapping and gap analysis', 'Water, sanitation, health, shelter and safety planning', 'Real-time facility monitoring', 'Crowd flow and command centre design', 'Post-event audit and lessons'],
    icon: 'event',
  },
  {
    slug: 'data-analytics-digital-governance',
    number: '07',
    title: 'Data, Analytics and Digital Governance',
    positioning: 'Make fragmented information useful for decisions.',
    overview: 'Harmonise departmental data and build decision systems that help leaders monitor, anticipate and act.',
    services: ['Data harmonisation across departments', 'District and state decision dashboards', 'Scheme monitoring and early-warning systems', 'Survey design and mobile field data collection', 'Data governance, privacy and security frameworks'],
    icon: 'data',
  },
  {
    slug: 'social-impact-assessment',
    number: '08',
    title: 'Social Impact Assessment and Evaluation',
    positioning: 'Measure impact from evidence, not assumptions.',
    overview: 'Study beneficiaries, distribution and outcomes to improve projects, programmes and public accountability.',
    services: ['Social impact assessment', 'Beneficiary impact and scheme evaluation', 'Baseline, mid-line and end-line surveys', 'Third-party and concurrent monitoring', 'Results frameworks and outcome indicators'],
    icon: 'assessment',
  },
  {
    slug: 'climate-energy-infrastructure',
    number: '09',
    title: 'Climate, Energy and Infrastructure Engineering',
    positioning: 'Engineer infrastructure for efficiency and changing conditions.',
    overview: 'Combine climate planning, energy analysis and project engineering to improve public assets and delivery.',
    services: ['Climate action plans and carbon neutrality roadmaps', 'Energy audits for public buildings', 'HVAC and cooling system design review', 'Green building and heat-resilience strategies', 'Project management consultancy'],
    icon: 'climate',
  },
];
