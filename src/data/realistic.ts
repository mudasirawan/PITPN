/**
 * Realistic Pakistan-focused mock data: cities, parks, company profiles, investors, startup cards.
 */

export const pakistanCities = [
  'Islamabad',
  'Lahore',
  'Karachi',
  'Faisalabad',
  'Rawalpindi',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Sargodha',
  'Bahawalpur',
  'Gujranwala',
  'Hyderabad',
  'Mardan',
  'Abbottabad',
] as const

export const techParks = [
  { id: '1', name: 'National Science & Technology Park', city: 'Islamabad', companies: 42, focus: ['AI', 'Fintech', 'HealthTech'], logo: 'NSTP', address: 'Plot 23, Sector H-9/4', established: '2019' },
  { id: '2', name: 'Lahore Knowledge Park', city: 'Lahore', companies: 38, focus: ['E-commerce', 'EdTech', 'AgriTech'], logo: 'LKP', address: 'DHA Phase 6', established: '2020' },
  { id: '3', name: 'Karachi Innovation Hub', city: 'Karachi', companies: 55, focus: ['Logistics', 'Fintech', 'Retail'], logo: 'KIH', address: 'Korangi Creek', established: '2018' },
  { id: '4', name: 'Peshawar Digital City', city: 'Peshawar', companies: 18, focus: ['EdTech', 'GovTech'], logo: 'PDC', address: 'University Road', established: '2021' },
  { id: '5', name: 'Faisalabad Industrial Tech Park', city: 'Faisalabad', companies: 24, focus: ['Manufacturing', 'IoT'], logo: 'FITP', address: 'Satyana Road', established: '2020' },
  { id: '6', name: 'Islamabad Tech Valley', city: 'Islamabad', companies: 28, focus: ['SaaS', 'Cybersecurity'], logo: 'ITV', address: 'Blue Area', established: '2022' },
]

export const companyProfiles = [
  { id: '1', name: 'TechVentures PK', initials: 'TV', parkId: '1', city: 'Islamabad', stage: 'Growth', sector: 'Fintech', employees: '50-200', funding: 'Series A', tagline: 'Payment infrastructure for Pakistani SMEs', founded: '2021', tags: ['Payments', 'SME', 'API'] },
  { id: '2', name: 'EduStream', initials: 'ES', parkId: '2', city: 'Lahore', stage: 'Seed', sector: 'EdTech', employees: '11-50', funding: 'Pre-seed', tagline: 'Live learning for schools and universities', founded: '2023', tags: ['K-12', 'LMS', 'Live'] },
  { id: '3', name: 'AgriSmart Solutions', initials: 'AS', parkId: '2', city: 'Lahore', stage: 'Early', sector: 'AgriTech', employees: '11-50', funding: 'Seed', tagline: 'Crop intelligence and supply chain for farmers', founded: '2022', tags: ['Agri', 'IoT', 'Supply chain'] },
  { id: '4', name: 'HealthBridge AI', initials: 'HB', parkId: '1', city: 'Islamabad', stage: 'Growth', sector: 'HealthTech', employees: '50-200', funding: 'Series B', tagline: 'AI-powered diagnostics and health records', founded: '2020', tags: ['Diagnostics', 'EHR', 'AI'] },
  { id: '5', name: 'ShipLogix', initials: 'SL', parkId: '3', city: 'Karachi', stage: 'Early', sector: 'Logistics', employees: '11-50', funding: 'Seed', tagline: 'Last-mile and cross-border logistics', founded: '2022', tags: ['Logistics', 'API', 'B2B'] },
  { id: '6', name: 'RetailStack', initials: 'RS', parkId: '3', city: 'Karachi', stage: 'Seed', sector: 'Retail', employees: '1-10', funding: 'Bootstrapped', tagline: 'POS and inventory for small retailers', founded: '2023', tags: ['Retail', 'POS', 'SMB'] },
  { id: '7', name: 'DataFlow Labs', initials: 'DF', parkId: '1', city: 'Islamabad', stage: 'Seed', sector: 'AI', employees: '11-50', funding: 'Pre-seed', tagline: 'Data pipelines and ML infrastructure', founded: '2023', tags: ['Data', 'ML', 'Infra'] },
  { id: '8', name: 'SecurePay', initials: 'SP', parkId: '1', city: 'Islamabad', stage: 'Early', sector: 'Fintech', employees: '11-50', funding: 'Seed', tagline: 'Fraud detection and payment security', founded: '2022', tags: ['Security', 'Payments'] },
]

export const investorProfiles = [
  { id: '1', name: 'Pak Ventures Fund', initials: 'PV', type: 'VC', focus: ['Fintech', 'EdTech'], portfolio: 24, avgCheck: '$500K – $2M', tagline: 'Early-growth stage VC in Pakistan', city: 'Islamabad' },
  { id: '2', name: 'Karachi Angels', initials: 'KA', type: 'Angel Network', focus: ['Early stage'], portfolio: 45, avgCheck: '$50K – $200K', tagline: 'Angel syndicate for Pakistani startups', city: 'Karachi' },
  { id: '3', name: 'Tech Growth Capital', initials: 'TG', type: 'VC', focus: ['HealthTech', 'AI'], portfolio: 12, avgCheck: '$1M – $5M', tagline: 'Growth and Series A/B in tech', city: 'Lahore' },
  { id: '4', name: 'Lahore Ventures', initials: 'LV', type: 'VC', focus: ['AgriTech', 'Logistics'], portfolio: 18, avgCheck: '$300K – $1M', tagline: 'Sector-focused early stage', city: 'Lahore' },
  { id: '5', name: 'Islamabad Angel Group', initials: 'IA', type: 'Angel Network', focus: ['Seed'], portfolio: 32, avgCheck: '$25K – $100K', tagline: 'Angel investing in NSTP companies', city: 'Islamabad' },
]

export const startupCards = [
  { id: '1', name: 'TechVentures PK', initials: 'TV', sector: 'Fintech', stage: 'Growth', city: 'Islamabad', park: 'NSTP', tagline: 'Payment infrastructure for SMEs', ask: '$2M', metric: '50K+', metricLabel: 'transactions/mo', tags: ['Payments', 'API'], deckSlides: 12 },
  { id: '2', name: 'EduStream', initials: 'ES', sector: 'EdTech', stage: 'Seed', city: 'Lahore', park: 'LKP', tagline: 'Live learning for schools', ask: '$500K', metric: '120+', metricLabel: 'schools', tags: ['K-12', 'LMS'], deckSlides: 10 },
  { id: '3', name: 'AgriSmart Solutions', initials: 'AS', sector: 'AgriTech', stage: 'Early', city: 'Lahore', park: 'LKP', tagline: 'Crop intelligence for farmers', ask: '$750K', metric: '5K+', metricLabel: 'farmers', tags: ['Agri', 'IoT'], deckSlides: 14 },
  { id: '4', name: 'HealthBridge AI', initials: 'HB', sector: 'HealthTech', stage: 'Growth', city: 'Islamabad', park: 'NSTP', tagline: 'AI diagnostics and health records', ask: '$3M', metric: '20+', metricLabel: 'hospital partners', tags: ['AI', 'EHR'], deckSlides: 15 },
  { id: '5', name: 'ShipLogix', initials: 'SL', sector: 'Logistics', stage: 'Early', city: 'Karachi', park: 'KIH', tagline: 'Last-mile and cross-border logistics', ask: '$1M', metric: '15K+', metricLabel: 'shipments/mo', tags: ['Logistics', 'API'], deckSlides: 11 },
  { id: '6', name: 'RetailStack', initials: 'RS', sector: 'Retail', stage: 'Seed', city: 'Karachi', park: 'KIH', tagline: 'POS and inventory for retailers', ask: '$300K', metric: '500+', metricLabel: 'stores', tags: ['Retail', 'SMB'], deckSlides: 9 },
]

/** Sector to icon/emoji for consistent iconography */
export const sectorIcons: Record<string, string> = {
  'Fintech': '💳',
  'EdTech': '📚',
  'AgriTech': '🌾',
  'HealthTech': '🏥',
  'Logistics': '📦',
  'Retail': '🛒',
  'AI': '🤖',
  'E-commerce': '🛍️',
  'SaaS': '☁️',
  'Cybersecurity': '🔒',
  'IoT': '📡',
  'GovTech': '🏛️',
  'Manufacturing': '⚙️',
}

/** Stage to display label */
export const stageLabels: Record<string, string> = {
  Seed: 'Seed',
  'Pre-seed': 'Pre-seed',
  Early: 'Early',
  Growth: 'Growth',
  'Series A': 'Series A',
  'Series B': 'Series B',
}
