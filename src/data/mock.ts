import { techParks, companyProfiles, investorProfiles, startupCards, pakistanCities, sectorIcons, stageLabels } from './realistic'

export { pakistanCities, sectorIcons, stageLabels, startupCards, investorProfiles }
export const companyProfilesList = companyProfiles

export const SITE_NAME = 'Pakistan Innovation & Technology Parks Network'
export const SITE_SHORT = 'PITPN'

export type UserRole = 'public' | 'company' | 'park' | 'investor' | 'admin'

export const parks = techParks.map((p) => ({ ...p, logo: p.logo }))

export const companies = companyProfiles.map((c) => ({
  id: c.id,
  name: c.name,
  parkId: c.parkId,
  stage: c.stage,
  sector: c.sector,
  employees: c.employees,
  funding: c.funding,
  tagline: c.tagline,
  initials: c.initials,
  city: c.city,
  tags: c.tags,
}))

export const investors = investorProfiles.map((i) => ({
  id: i.id,
  name: i.name,
  focus: i.focus,
  portfolio: i.portfolio,
  avgCheck: i.avgCheck,
  initials: i.initials,
  type: i.type,
  tagline: i.tagline,
  city: i.city,
}))

export const stats = {
  parks: 12,
  companies: 187,
  investors: 34,
  jobs: 420,
}

export const recentActivity = [
  { id: '1', type: 'company', text: 'TechVentures PK joined National Science & Technology Park', time: '2h ago' },
  { id: '2', type: 'funding', text: 'HealthBridge AI raised Series B', time: '5h ago' },
  { id: '3', type: 'park', text: 'Lahore Technology Park opened new cohort', time: '1d ago' },
  { id: '4', type: 'investor', text: 'Pak Ventures Fund invested in 2 startups', time: '2d ago' },
]

export type NavItem = { to: string; label: string; icon?: string }

export type NavGroup = { label: string; items: NavItem[] }

export const navPublic: NavItem[] = [
  { to: '/', label: 'Home' },
  { to: '/map', label: 'Innovation Map' },
  { to: '/hub', label: 'Collaboration Hub' },
  { to: '/parks', label: 'Technology Parks' },
  { to: '/companies', label: 'Companies' },
  { to: '/about', label: 'About' },
]

export const navPublicGroups: NavGroup[] = [
  { label: 'Discover', items: [{ to: '/', label: 'Home' }, { to: '/map', label: 'Innovation Map' }, { to: '/hub', label: 'Collaboration Hub' }] },
  { label: 'Network', items: [{ to: '/parks', label: 'Technology Parks' }, { to: '/companies', label: 'Companies' }] },
  { label: 'About', items: [{ to: '/about', label: 'About' }] },
]

export const navDashboard: NavItem[] = [
  { to: '/dashboard', label: 'Overview', icon: '📊' },
  { to: '/dashboard/parks', label: 'Parks', icon: '🏛️' },
  { to: '/dashboard/companies', label: 'Companies', icon: '🏢' },
  { to: '/dashboard/investors', label: 'Investors', icon: '💰' },
  { to: '/dashboard/admin', label: 'Admin', icon: '⚙️' },
]

export const navDashboardGroups: NavGroup[] = [
  { label: 'Overview', items: [{ to: '/dashboard', label: 'Overview', icon: '📊' }] },
  { label: 'Network', items: [{ to: '/dashboard/parks', label: 'Parks', icon: '🏛️' }, { to: '/dashboard/companies', label: 'Companies', icon: '🏢' }, { to: '/dashboard/investors', label: 'Investors', icon: '💰' }] },
  { label: 'Admin', items: [{ to: '/dashboard/admin', label: 'Admin', icon: '⚙️' }] },
]

// Company Dashboard mock data
export const companyStats = {
  profileViews: 1247,
  profileViewsChange: '+12%',
  partnerships: 8,
  partnershipsChange: '+2',
  projects: 5,
  projectsChange: '+1',
  investors: 3,
  investorsChange: '+1',
}

export const companyProfile = {
  name: 'TechVentures PK',
  initials: 'TV',
  tagline: 'Fintech solutions for Pakistan',
  sector: 'Fintech',
  stage: 'Growth',
  park: 'National Science & Technology Park',
  employees: '50-200',
  funding: 'Series A',
  website: 'techventures.pk',
  description: 'Building next-generation payment and lending infrastructure for SMEs across Pakistan.',
}

export const companyActivity = [
  { id: '1', text: 'Profile viewed by Pak Ventures Fund', time: '1h ago', type: 'view' },
  { id: '2', text: 'Partnership request from AgriSmart Solutions', time: '3h ago', type: 'partnership' },
  { id: '3', text: 'Project "PayLink API" marked 80% complete', time: '5h ago', type: 'project' },
  { id: '4', text: 'Investor Karachi Angels requested intro', time: '1d ago', type: 'investor' },
  { id: '5', text: 'New collaboration from Lahore Tech Park', time: '2d ago', type: 'collab' },
]

export const companyProjects = [
  { id: '1', name: 'PayLink API', status: 'Active', progress: 80, partner: 'Bank Al-Habib' },
  { id: '2', name: 'SME Lending Platform', status: 'Active', progress: 45, partner: '—' },
  { id: '3', name: 'Fraud Detection v2', status: 'Pilot', progress: 100, partner: 'Tech Growth Capital' },
  { id: '4', name: 'Mobile Wallet SDK', status: 'Planning', progress: 10, partner: '—' },
  { id: '5', name: 'Cross-border Remittance', status: 'Active', progress: 60, partner: 'State Bank' },
]

export const partnershipRequests = [
  { id: '1', from: 'AgriSmart Solutions', type: 'Integration partner', message: 'API integration for agri payments', time: '3h ago', status: 'pending' },
  { id: '2', from: 'Lahore Technology Park', type: 'Program partner', message: 'Join Q1 accelerator cohort', time: '1d ago', status: 'pending' },
  { id: '3', from: 'EduStream', type: 'Co-marketing', message: 'Joint webinar on fintech in education', time: '2d ago', status: 'accepted' },
]

export const companyAnalytics = {
  viewsByWeek: [420, 380, 510, 490, 520, 480, 540],
  partnershipsByMonth: [1, 2, 2, 3, 2, 3],
  topReferrers: [
    { name: 'PITPN Directory', count: 340 },
    { name: 'LinkedIn', count: 210 },
    { name: 'Park page', count: 180 },
    { name: 'Direct', count: 150 },
  ],
}

export const navCompanyDashboard: NavItem[] = [
  { to: '/company', label: 'Overview', icon: '📊' },
  { to: '/company/profile', label: 'Profile Management', icon: '👤' },
  { to: '/company/projects', label: 'Projects', icon: '📁' },
  { to: '/company/collaboration', label: 'Collaboration Hub', icon: '🤝' },
  { to: '/company/analytics', label: 'Analytics', icon: '📈' },
]

// Park Management mock data (current park: National Science & Technology Park)
export const parkCurrent = {
  id: '1',
  name: 'National Science & Technology Park',
  city: 'Islamabad',
  address: 'Plot 23, Sector H-9/4, Islamabad',
  lat: 33.6844,
  lng: 73.0479,
  capacity: 50,
  focus: ['AI', 'Fintech', 'HealthTech'],
  logo: '🏛️',
}

export const parkMetrics = {
  tenants: 42,
  tenantsChange: '+5',
  occupancy: 84,
  occupancyChange: '+4%',
  applications: 12,
  applicationsChange: '+3',
  opportunities: 8,
  opportunitiesChange: '+2',
}

export const parkTenants = [
  { id: '1', name: 'TechVentures PK', sector: 'Fintech', stage: 'Growth', unit: 'Block A-12', since: 'Jan 2023', status: 'Active' },
  { id: '4', name: 'HealthBridge AI', sector: 'HealthTech', stage: 'Growth', unit: 'Block A-14', since: 'Mar 2023', status: 'Active' },
  { id: '7', name: 'DataFlow Labs', sector: 'AI', stage: 'Seed', unit: 'Block B-03', since: 'Jun 2023', status: 'Active' },
  { id: '8', name: 'SecurePay', sector: 'Fintech', stage: 'Early', unit: 'Block B-07', since: 'Sep 2023', status: 'Active' },
  { id: '9', name: 'MedTech Solutions', sector: 'HealthTech', stage: 'Seed', unit: 'Block C-01', since: 'Nov 2023', status: 'Active' },
]

export const parkRegisteredCompanies = parkTenants

export const parkOpportunities = [
  { id: '1', title: 'Backend Engineer', type: 'Job', company: 'TechVentures PK', posted: '2d ago', applicants: 12, status: 'Open' },
  { id: '2', title: 'Q1 Accelerator Program', type: 'Program', company: 'Park', posted: '5d ago', applicants: 24, status: 'Open' },
  { id: '3', title: 'API Partnership Call', type: 'Partnership', company: 'HealthBridge AI', posted: '1w ago', applicants: 5, status: 'Closed' },
  { id: '4', title: 'Data Science Intern', type: 'Job', company: 'DataFlow Labs', posted: '1w ago', applicants: 18, status: 'Open' },
]

export const parkActivity = [
  { id: '1', text: 'New tenant application: AgriTech Startup', time: '1h ago', type: 'application' },
  { id: '2', text: 'Opportunity "Backend Engineer" received 3 new applicants', time: '3h ago', type: 'opportunity' },
  { id: '3', text: 'TechVentures PK renewed lease', time: '1d ago', type: 'tenant' },
  { id: '4', text: 'Q1 Accelerator cohort finalized', time: '2d ago', type: 'program' },
]

export const parkReportsData = {
  tenantsByMonth: [38, 39, 40, 41, 40, 42],
  occupancyByMonth: [76, 78, 80, 82, 82, 84],
  applicationsByMonth: [8, 10, 12, 9, 11, 12],
}

export const navParkDashboard: NavItem[] = [
  { to: '/park', label: 'Park Overview', icon: '📊' },
  { to: '/park/companies', label: 'Companies Directory', icon: '🏢' },
  { to: '/park/map', label: 'Map View', icon: '🗺️' },
  { to: '/park/opportunities', label: 'Opportunities', icon: '📋' },
  { to: '/park/reports', label: 'Reports', icon: '📈' },
]

// Innovation Map: nodes with geo for map and network viz
export type MapNodeType = 'park' | 'city' | 'investor'

export type MapNode = {
  id: string
  type: MapNodeType
  name: string
  lat: number
  lng: number
  details?: {
    companies?: number
    focus?: string[]
    sector?: string
    portfolio?: number
    avgCheck?: string
  }
}

export const mapNodes: MapNode[] = [
  { id: 'p1', type: 'park', name: 'National Science & Technology Park', lat: 33.6844, lng: 73.0479, details: { companies: 42, focus: ['AI', 'Fintech', 'HealthTech'] } },
  { id: 'p2', type: 'park', name: 'Lahore Technology Park', lat: 31.5204, lng: 74.3587, details: { companies: 38, focus: ['E-commerce', 'EdTech', 'AgriTech'] } },
  { id: 'p3', type: 'park', name: 'Karachi Innovation Hub', lat: 24.8607, lng: 67.0011, details: { companies: 55, focus: ['Logistics', 'Fintech', 'Retail'] } },
  { id: 'p4', type: 'park', name: 'Peshawar Digital Park', lat: 34.0151, lng: 71.5249, details: { companies: 18, focus: ['EdTech', 'GovTech'] } },
  { id: 'p5', type: 'park', name: 'Faisalabad Industrial Tech Park', lat: 31.4181, lng: 73.0776, details: { companies: 24, focus: ['Manufacturing', 'IoT'] } },
  { id: 'c1', type: 'city', name: 'Islamabad', lat: 33.6931, lng: 73.0642 },
  { id: 'c2', type: 'city', name: 'Lahore', lat: 31.5497, lng: 74.3436 },
  { id: 'c3', type: 'city', name: 'Karachi', lat: 24.8607, lng: 67.0011 },
  { id: 'c4', type: 'city', name: 'Peshawar', lat: 34.0151, lng: 71.5249 },
  { id: 'c5', type: 'city', name: 'Faisalabad', lat: 31.4181, lng: 73.0776 },
  { id: 'i1', type: 'investor', name: 'Pak Ventures Fund', lat: 33.69, lng: 73.05, details: { portfolio: 24, avgCheck: '$500K - $2M' } },
  { id: 'i2', type: 'investor', name: 'Karachi Angels', lat: 24.87, lng: 67.02, details: { portfolio: 45, avgCheck: '$50K - $200K' } },
  { id: 'i3', type: 'investor', name: 'Tech Growth Capital', lat: 31.53, lng: 74.36, details: { portfolio: 12, avgCheck: '$1M - $5M' } },
]

// Edges for network viz (park–park and park–investor links)
export const mapEdges: { from: string; to: string }[] = [
  { from: 'p1', to: 'p2' }, { from: 'p1', to: 'p3' }, { from: 'p2', to: 'p3' }, { from: 'p2', to: 'p5' }, { from: 'p3', to: 'p4' },
  { from: 'p1', to: 'i1' }, { from: 'p2', to: 'i3' }, { from: 'p3', to: 'i2' },
]

// Collaboration Hub mock data
export const hubThreads = [
  { id: '1', name: 'AgriSmart Solutions', lastMessage: 'Thanks for the intro. When can we schedule a call?', time: '2m ago', unread: 2 },
  { id: '2', name: 'Lahore Tech Park', lastMessage: 'Q1 cohort dates are confirmed.', time: '1h ago', unread: 0 },
  { id: '3', name: 'Pak Ventures Fund', lastMessage: 'We’d like to see the deck by Friday.', time: '3h ago', unread: 1 },
]

export const hubMessages = [
  { id: '1', from: 'them', text: 'Hi, we’re interested in API integration for agri payments.', time: '10:32' },
  { id: '2', from: 'me', text: 'Sure, I’ll connect you with our integration team.', time: '10:35' },
  { id: '3', from: 'them', text: 'Thanks for the intro. When can we schedule a call?', time: '10:38' },
]

export const hubMatchmakingProjects = [
  { id: '1', title: 'PayLink API Integration', owner: 'TechVentures PK', sector: 'Fintech', match: 92, lookingFor: 'Integration partner' },
  { id: '2', title: 'EdTech Platform Pilot', owner: 'EduStream', sector: 'EdTech', match: 88, lookingFor: 'Schools / NGOs' },
  { id: '3', title: 'Agri Supply Chain Dashboard', owner: 'AgriSmart Solutions', sector: 'AgriTech', match: 85, lookingFor: 'Data / Logistics' },
  { id: '4', title: 'Health Records API', owner: 'HealthBridge AI', sector: 'HealthTech', match: 78, lookingFor: 'Hospital partners' },
  { id: '5', title: 'Last-Mile Logistics API', owner: 'ShipLogix', sector: 'Logistics', match: 75, lookingFor: 'E-commerce platforms' },
]

export const hubPartnershipRequests = [
  { id: '1', from: 'AgriSmart Solutions', type: 'Integration partner', message: 'API integration for agri payments', time: '3h ago', status: 'pending' },
  { id: '2', from: 'Lahore Technology Park', type: 'Program partner', message: 'Join Q1 accelerator cohort', time: '1d ago', status: 'pending' },
  { id: '3', from: 'EduStream', type: 'Co-marketing', message: 'Joint webinar on fintech in education', time: '2d ago', status: 'accepted' },
  { id: '4', from: 'Karachi Angels', type: 'Investor intro', message: 'Intro to portfolio companies', time: '3d ago', status: 'declined' },
]

export const hubEvents = [
  { id: '1', title: 'PITPN Quarterly Meetup', date: '2025-02-15', time: '2:00 PM', location: 'Islamabad', type: 'Meetup' },
  { id: '2', title: 'Fintech Demo Day', date: '2025-02-18', time: '10:00 AM', location: 'Lahore', type: 'Demo Day' },
  { id: '3', title: 'Investor Office Hours', date: '2025-02-20', time: '4:00 PM', location: 'Online', type: 'Office Hours' },
  { id: '4', title: 'Q1 Accelerator Kickoff', date: '2025-02-22', time: '9:00 AM', location: 'Karachi', type: 'Program' },
  { id: '5', title: 'EdTech Roundtable', date: '2025-02-25', time: '3:00 PM', location: 'Lahore', type: 'Roundtable' },
]

export const hubDiscussionBoards = [
  { id: '1', name: 'General', description: 'News and announcements', threads: 42, posts: 156 },
  { id: '2', name: 'Fintech', description: 'Payments, lending, and fintech', threads: 28, posts: 89 },
  { id: '3', name: 'EdTech & HealthTech', description: 'Education and health innovation', threads: 19, posts: 67 },
  { id: '4', name: 'Partnerships', description: 'Find partners and collaborators', threads: 35, posts: 112 },
  { id: '5', name: 'Investor Relations', description: 'Funding and investor updates', threads: 22, posts: 78 },
]

export const navHub: NavItem[] = [
  { to: '/hub', label: 'Messages', icon: '💬' },
  { to: '/hub/projects', label: 'Projects', icon: '📁' },
  { to: '/hub/partnerships', label: 'Partnerships', icon: '🤝' },
  { to: '/hub/events', label: 'Events', icon: '📅' },
  { to: '/hub/discussions', label: 'Discussions', icon: '📋' },
]

// Investor Dashboard: use rich startup cards (initials, tagline, metric, tags)
export const investorStartups = startupCards

export const investorOpportunities = [
  { id: '1', startup: 'TechVentures PK', sector: 'Fintech', stage: 'Growth', ask: '$2M', status: 'Pitch received', date: '2d ago', fit: 92 },
  { id: '2', startup: 'HealthBridge AI', sector: 'HealthTech', stage: 'Growth', ask: '$3M', status: 'In review', date: '5d ago', fit: 88 },
  { id: '3', startup: 'AgriSmart Solutions', sector: 'AgriTech', stage: 'Early', ask: '$750K', status: 'Meeting scheduled', date: '1w ago', fit: 85 },
  { id: '4', startup: 'EduStream', sector: 'EdTech', stage: 'Seed', ask: '$500K', status: 'Pitch received', date: '1w ago', fit: 82 },
  { id: '5', startup: 'ShipLogix', sector: 'Logistics', stage: 'Early', ask: '$1M', status: 'New', date: '2w ago', fit: 78 },
]

export const investorPortfolio = [
  { id: '1', name: 'TechVentures PK', sector: 'Fintech', invested: '$1.5M', date: 'Jan 2023', stage: 'Series A' },
  { id: '2', name: 'HealthBridge AI', sector: 'HealthTech', invested: '$2M', date: 'Jun 2023', stage: 'Series B' },
  { id: '3', name: 'EduStream', sector: 'EdTech', invested: '$200K', date: 'Sep 2024', stage: 'Seed' },
]

export const investorAnalytics = {
  dealFlowByMonth: [3, 5, 4, 6, 5, 7],
  pipelineByStage: [8, 5, 3, 2],
  sectors: [
    { name: 'Fintech', count: 12 },
    { name: 'HealthTech', count: 8 },
    { name: 'EdTech', count: 6 },
    { name: 'AgriTech', count: 5 },
  ],
}

export const navInvestor: NavItem[] = [
  { to: '/investor', label: 'Discover Startups', icon: '🔍' },
  { to: '/investor/opportunities', label: 'Opportunities', icon: '📋' },
  { to: '/investor/portfolio', label: 'Portfolio', icon: '💼' },
  { to: '/investor/analytics', label: 'Analytics', icon: '📈' },
]

// Admin Control Panel mock data
export const adminSystemStats = {
  users: 1247,
  usersChange: '+12%',
  parks: 12,
  parksChange: '+2',
  companies: 187,
  companiesChange: '+18',
  pendingApprovals: 8,
  pendingChange: '-3',
}

export const adminUsers = [
  { id: '1', email: 'admin@pitpn.pk', name: 'Admin User', role: 'admin', status: 'Active', lastActive: '1m ago' },
  { id: '2', email: 'sarah@techventures.pk', name: 'Sarah Khan', role: 'company', status: 'Active', lastActive: '2h ago' },
  { id: '3', email: 'ali@nstp.gov.pk', name: 'Ali Ahmed', role: 'park', status: 'Active', lastActive: '5h ago' },
  { id: '4', email: 'investor@pakventures.com', name: 'Investor Team', role: 'investor', status: 'Active', lastActive: '1d ago' },
  { id: '5', email: 'pending@newpark.pk', name: 'New Park Rep', role: 'park', status: 'Pending', lastActive: '—' },
]

export const adminParkApprovals = [
  { id: '6', name: 'Quetta Innovation Hub', city: 'Quetta', submitted: '2d ago', status: 'pending' },
  { id: '7', name: 'Multan Tech Park', city: 'Multan', submitted: '5d ago', status: 'pending' },
  { id: '1', name: 'National Science & Technology Park', city: 'Islamabad', submitted: 'Jan 2023', status: 'approved' },
  { id: '2', name: 'Lahore Technology Park', city: 'Lahore', submitted: 'Feb 2023', status: 'approved' },
]

export const adminCompanyVerification = [
  { id: '10', name: 'NewStartup PK', sector: 'Fintech', park: 'NSTP Islamabad', submitted: '1d ago', status: 'pending' },
  { id: '11', name: 'EduTech Labs', sector: 'EdTech', park: 'Lahore Tech Park', submitted: '3d ago', status: 'pending' },
  { id: '1', name: 'TechVentures PK', sector: 'Fintech', park: 'NSTP Islamabad', submitted: 'Jan 2023', status: 'verified' },
  { id: '2', name: 'EduStream', sector: 'EdTech', park: 'Lahore Tech Park', submitted: 'Mar 2023', status: 'verified' },
]

export const adminPlatformAnalytics = {
  signupsByMonth: [45, 52, 48, 61, 58, 72],
  activeUsersByMonth: [320, 380, 410, 450, 480, 520],
  contentByType: [
    { name: 'Companies', count: 187 },
    { name: 'Parks', count: 12 },
    { name: 'Opportunities', count: 420 },
    { name: 'Events', count: 34 },
  ],
}

export const adminActivityLogs = [
  { id: '1', action: 'Park approved', target: 'Quetta Innovation Hub', user: 'Admin', time: '10m ago' },
  { id: '2', action: 'Company verified', target: 'NewStartup PK', user: 'Admin', time: '1h ago' },
  { id: '3', action: 'User role updated', target: 'sarah@techventures.pk', user: 'Admin', time: '2h ago' },
  { id: '4', action: 'Park rejected', target: 'Test Park', user: 'Admin', time: '5h ago' },
  { id: '5', action: 'Bulk export', target: 'Companies list', user: 'Admin', time: '1d ago' },
]

export const navAdminPanel: NavItem[] = [
  { to: '/admin-panel', label: 'Admin Overview', icon: '📊' },
  { to: '/admin-panel/users', label: 'Users', icon: '👤' },
  { to: '/admin-panel/parks', label: 'Tech Parks', icon: '🏛️' },
  { to: '/admin-panel/companies', label: 'Companies', icon: '🏢' },
  { to: '/admin-panel/analytics', label: 'Analytics', icon: '📈' },
  { to: '/admin-panel/settings', label: 'Settings', icon: '⚙️' },
]
