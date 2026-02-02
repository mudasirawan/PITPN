import type { BreadcrumbItem } from '../components/ui/Breadcrumbs'

const routeLabels: Record<string, string> = {
  '/': 'Home',
  '/map': 'Innovation Map',
  '/hub': 'Collaboration Hub',
  '/parks': 'Technology Parks',
  '/companies': 'Companies',
  '/about': 'About',
  '/dashboard': 'Overview',
  '/dashboard/parks': 'Parks',
  '/dashboard/companies': 'Companies',
  '/dashboard/investors': 'Investors',
  '/dashboard/admin': 'Admin',
  '/company': 'Overview',
  '/company/profile': 'Profile',
  '/company/projects': 'Projects',
  '/company/collaboration': 'Collaboration Hub',
  '/company/analytics': 'Analytics',
  '/park': 'Overview',
  '/park/companies': 'Companies Directory',
  '/park/map': 'Map View',
  '/park/opportunities': 'Opportunities',
  '/park/reports': 'Reports',
  '/hub/projects': 'Projects',
  '/hub/partnerships': 'Partnerships',
  '/hub/events': 'Events',
  '/hub/discussions': 'Discussions',
  '/investor': 'Discover Startups',
  '/investor/opportunities': 'Opportunities',
  '/investor/portfolio': 'Portfolio',
  '/investor/analytics': 'Analytics',
  '/admin-panel': 'Admin Overview',
  '/admin-panel/users': 'Users',
  '/admin-panel/parks': 'Tech Parks',
  '/admin-panel/companies': 'Companies',
  '/admin-panel/analytics': 'Analytics',
  '/admin-panel/settings': 'Settings',
}

const routeParents: Record<string, string> = {
  '/map': '/',
  '/hub': '/',
  '/parks': '/',
  '/companies': '/',
  '/about': '/',
  '/dashboard/parks': '/dashboard',
  '/dashboard/companies': '/dashboard',
  '/dashboard/investors': '/dashboard',
  '/dashboard/admin': '/dashboard',
  '/company/profile': '/company',
  '/company/projects': '/company',
  '/company/collaboration': '/company',
  '/company/analytics': '/company',
  '/park/companies': '/park',
  '/park/map': '/park',
  '/park/opportunities': '/park',
  '/park/reports': '/park',
  '/hub/projects': '/hub',
  '/hub/partnerships': '/hub',
  '/hub/events': '/hub',
  '/hub/discussions': '/hub',
  '/investor/opportunities': '/investor',
  '/investor/portfolio': '/investor',
  '/investor/analytics': '/investor',
  '/admin-panel/users': '/admin-panel',
  '/admin-panel/parks': '/admin-panel',
  '/admin-panel/companies': '/admin-panel',
  '/admin-panel/analytics': '/admin-panel',
  '/admin-panel/settings': '/admin-panel',
}

const sectionLabels: Record<string, string> = {
  '/': 'PITPN',
  '/dashboard': 'Dashboard',
  '/company': 'Company',
  '/park': 'Park',
  '/hub': 'Collaboration Hub',
  '/investor': 'Investor',
  '/admin-panel': 'Admin',
}

export function getBreadcrumbs(pathname: string): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = []
  let current = pathname
  const seen = new Set<string>()

  while (current) {
    if (seen.has(current)) break
    seen.add(current)
    const label = routeLabels[current] ?? sectionLabels[current] ?? (current.slice(1) || 'Home')
    items.unshift({ label: label === 'PITPN' ? 'Home' : label, to: current })
    current = routeParents[current] ?? ''
  }

  if (items.length > 0 && items[0].label === 'Home' && pathname !== '/') {
    items[0].label = 'PITPN'
  }
  return items
}
