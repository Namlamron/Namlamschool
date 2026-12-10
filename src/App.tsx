import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { LandingPage } from './pages/LandingPage'
import {
  ChallengesPage, CreatorDirectoryPage, CreatorProfilePage, DashboardPage, DiscoverPage,
  MembershipPage, MessagesPage, NotFoundPage, OpportunitiesPage, ProfessionalProfilePage,
  SettingsPage, SponsorsPage, StudentNetworkPage, TalentDirectoryPage,
} from './pages/PlatformPages'

function Platform({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 })
  }, [pathname])
  return null
}

export function App() {
  return <><ScrollToTop/><Routes>
    <Route path="/" element={<LandingPage/>}/>
    <Route path="/app" element={<Platform><DiscoverPage/></Platform>}/>
    <Route path="/app/talent" element={<Platform><TalentDirectoryPage/></Platform>}/>
    <Route path="/app/talent/:id" element={<Platform><ProfessionalProfilePage/></Platform>}/>
    <Route path="/app/creators" element={<Platform><CreatorDirectoryPage/></Platform>}/>
    <Route path="/app/creators/:id" element={<Platform><CreatorProfilePage/></Platform>}/>
    <Route path="/app/opportunities" element={<Platform><OpportunitiesPage/></Platform>}/>
    <Route path="/app/students" element={<Platform><StudentNetworkPage/></Platform>}/>
    <Route path="/app/challenges" element={<Platform><ChallengesPage/></Platform>}/>
    <Route path="/app/sponsors" element={<Platform><SponsorsPage/></Platform>}/>
    <Route path="/app/messages" element={<Platform><MessagesPage/></Platform>}/>
    <Route path="/app/membership" element={<Platform><MembershipPage/></Platform>}/>
    <Route path="/app/dashboard" element={<Platform><DashboardPage/></Platform>}/>
    <Route path="/app/settings" element={<Platform><SettingsPage/></Platform>}/>
    <Route path="/app/*" element={<Platform><NotFoundPage/></Platform>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></>
}
