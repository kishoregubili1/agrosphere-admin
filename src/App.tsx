import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useThemeStore } from '@/store/themeStore'
import LoginPage from '@/pages/LoginPage'
import DashboardLayout from '@/components/layout/DashboardLayout'
import DashboardPage from '@/pages/DashboardPage'
import FarmersPage from '@/pages/FarmersPage'
import ConsumersPage from '@/pages/ConsumersPage'
import AnalyticsPage from '@/pages/AnalyticsPage'
import CropTypesPage from '@/pages/CropTypesPage'
import DiseasesPage from '@/pages/DiseasesPage'
import MarketplacePage from '@/pages/MarketplacePage'
import OrdersPage from '@/pages/OrdersPage'
import SettingsPage from '@/pages/SettingsPage'

function Guard({ children }: { children: React.ReactNode }) {
  const { user } = useAuthStore()
  return user ? <>{children}</> : <Navigate to="/login" replace />
}

export default function App() {
  const { theme } = useThemeStore()
  useEffect(() => { document.documentElement.className = theme }, [theme])
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<Guard><DashboardLayout /></Guard>}>
        <Route index element={<DashboardPage />} />
        <Route path="farmers" element={<FarmersPage />} />
        <Route path="consumers" element={<ConsumersPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="crop-types" element={<CropTypesPage />} />
        <Route path="diseases" element={<DiseasesPage />} />
        <Route path="marketplace" element={<MarketplacePage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
