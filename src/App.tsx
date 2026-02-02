import { Routes, Route, Navigate } from 'react-router-dom'
import { Sidebar } from './components/layout/Sidebar'
import { Header } from './components/layout/Header'
import { Home } from './pages/Home'
import { Parks } from './pages/Parks'
import { Companies } from './pages/Companies'
import { About } from './pages/About'
import { DashboardOverview } from './pages/dashboard/DashboardOverview'
import { DashboardParks } from './pages/dashboard/DashboardParks'
import { DashboardCompanies } from './pages/dashboard/DashboardCompanies'
import { DashboardInvestors } from './pages/dashboard/DashboardInvestors'
import { DashboardAdmin } from './pages/dashboard/DashboardAdmin'
import { Login } from './pages/auth/Login'
import { Register } from './pages/auth/Register'
import { RoleSelect } from './pages/auth/RoleSelect'
import { ForgotPassword } from './pages/auth/ForgotPassword'
import { CompanySidebar } from './components/layout/CompanySidebar'
import { CompanyHeader } from './components/layout/CompanyHeader'
import { CompanyOverview } from './pages/company/CompanyOverview'
import { CompanyProfile } from './pages/company/CompanyProfile'
import { CompanyProjects } from './pages/company/CompanyProjects'
import { CompanyCollaboration } from './pages/company/CompanyCollaboration'
import { CompanyAnalytics } from './pages/company/CompanyAnalytics'
import { ParkSidebar } from './components/layout/ParkSidebar'
import { ParkHeader } from './components/layout/ParkHeader'
import { ParkOverview } from './pages/park/ParkOverview'
import { ParkCompanies } from './pages/park/ParkCompanies'
import { ParkMap } from './pages/park/ParkMap'
import { ParkOpportunities } from './pages/park/ParkOpportunities'
import { ParkReports } from './pages/park/ParkReports'
import { InnovationMap } from './pages/InnovationMap'
import { HubSidebar } from './components/layout/HubSidebar'
import { HubHeader } from './components/layout/HubHeader'
import { HubMessages } from './pages/hub/HubMessages'
import { HubProjects } from './pages/hub/HubProjects'
import { HubPartnerships } from './pages/hub/HubPartnerships'
import { HubEvents } from './pages/hub/HubEvents'
import { HubDiscussions } from './pages/hub/HubDiscussions'
import { InvestorSidebar } from './components/layout/InvestorSidebar'
import { InvestorHeader } from './components/layout/InvestorHeader'
import { InvestorDiscover } from './pages/investor/InvestorDiscover'
import { InvestorOpportunities } from './pages/investor/InvestorOpportunities'
import { InvestorPortfolio } from './pages/investor/InvestorPortfolio'
import { InvestorAnalytics } from './pages/investor/InvestorAnalytics'
import { AdminPanelSidebar } from './components/layout/AdminPanelSidebar'
import { AdminPanelHeader } from './components/layout/AdminPanelHeader'
import { AdminOverview } from './pages/admin/AdminOverview'
import { AdminUsers } from './pages/admin/AdminUsers'
import { AdminParks } from './pages/admin/AdminParks'
import { AdminCompanies } from './pages/admin/AdminCompanies'
import { AdminAnalytics } from './pages/admin/AdminAnalytics'
import { AdminSettings } from './pages/admin/AdminSettings'
import { PageTransition } from './components/layout/PageTransition'
import { useState } from 'react'

function PublicLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  return (
    <div className="flex min-h-screen">
      <Sidebar variant="public" mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="flex-1 min-w-0 lg:pl-64">
        <Header showAuth onMenuClick={() => setSidebarOpen(true)} />
        <div className="p-4 sm:p-6">
          <PageTransition />
        </div>
      </main>
    </div>
  )
}

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  return (
    <div className="flex min-h-screen">
      <Sidebar variant="dashboard" mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="flex-1 min-w-0 lg:pl-64">
        <Header title="PITPN Dashboard" showAuth={false} onMenuClick={() => setSidebarOpen(true)} />
        <div className="p-4 sm:p-6">
          <PageTransition />
        </div>
      </main>
    </div>
  )
}

function CompanyDashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  return (
    <div className="flex min-h-screen">
      <CompanySidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="flex-1 min-w-0 lg:pl-64">
        <CompanyHeader onMenuClick={() => setSidebarOpen(true)} />
        <div className="p-4 sm:p-6">
          <PageTransition />
        </div>
      </main>
    </div>
  )
}

function ParkDashboardLayout() {
  return (
    <div className="flex min-h-screen">
      <ParkSidebar />
      <main className="flex-1 min-w-0 lg:pl-64">
        <ParkHeader />
        <div className="p-4 sm:p-6">
          <PageTransition />
        </div>
      </main>
    </div>
  )
}

function HubLayout() {
  return (
    <div className="flex min-h-screen">
      <HubSidebar />
      <main className="flex-1 min-w-0 lg:pl-64">
        <HubHeader />
        <div className="p-4 sm:p-6">
          <PageTransition />
        </div>
      </main>
    </div>
  )
}

function InvestorLayout() {
  return (
    <div className="flex min-h-screen">
      <InvestorSidebar />
      <main className="flex-1 min-w-0 lg:pl-64">
        <InvestorHeader />
        <div className="p-4 sm:p-6">
          <PageTransition />
        </div>
      </main>
    </div>
  )
}

function AdminPanelLayout() {
  return (
    <div className="flex min-h-screen">
      <AdminPanelSidebar />
      <main className="flex-1 min-w-0 lg:pl-64">
        <AdminPanelHeader />
        <div className="p-4 sm:p-6">
          <PageTransition />
        </div>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="parks" element={<Parks />} />
        <Route path="companies" element={<Companies />} />
        <Route path="about" element={<About />} />
      </Route>
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardOverview />} />
        <Route path="parks" element={<DashboardParks />} />
        <Route path="companies" element={<DashboardCompanies />} />
        <Route path="investors" element={<DashboardInvestors />} />
        <Route path="admin" element={<DashboardAdmin />} />
      </Route>
      <Route path="/company" element={<CompanyDashboardLayout />}>
        <Route index element={<CompanyOverview />} />
        <Route path="profile" element={<CompanyProfile />} />
        <Route path="projects" element={<CompanyProjects />} />
        <Route path="collaboration" element={<CompanyCollaboration />} />
        <Route path="analytics" element={<CompanyAnalytics />} />
      </Route>
      <Route path="/park" element={<ParkDashboardLayout />}>
        <Route index element={<ParkOverview />} />
        <Route path="companies" element={<ParkCompanies />} />
        <Route path="map" element={<ParkMap />} />
        <Route path="opportunities" element={<ParkOpportunities />} />
        <Route path="reports" element={<ParkReports />} />
      </Route>
      <Route path="/map" element={<InnovationMap />} />
      <Route path="/hub" element={<HubLayout />}>
        <Route index element={<HubMessages />} />
        <Route path="projects" element={<HubProjects />} />
        <Route path="partnerships" element={<HubPartnerships />} />
        <Route path="events" element={<HubEvents />} />
        <Route path="discussions" element={<HubDiscussions />} />
      </Route>
      <Route path="/investor" element={<InvestorLayout />}>
        <Route index element={<InvestorDiscover />} />
        <Route path="opportunities" element={<InvestorOpportunities />} />
        <Route path="portfolio" element={<InvestorPortfolio />} />
        <Route path="analytics" element={<InvestorAnalytics />} />
      </Route>
      <Route path="/admin-panel" element={<AdminPanelLayout />}>
        <Route index element={<AdminOverview />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="parks" element={<AdminParks />} />
        <Route path="companies" element={<AdminCompanies />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/register/role" element={<RoleSelect />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
