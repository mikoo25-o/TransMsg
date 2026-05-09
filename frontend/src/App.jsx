import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Dashboard from './pages/Dashboard'
import Campaigns from './pages/Campaigns'
import Compose from './pages/Compose'
import Accounts from './pages/Accounts'
import DeliveryLog from './pages/DeliveryLog'
import Translate from './pages/Translate'
import Analytics from './pages/Analytics'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="campaigns" element={<Campaigns />} />
          <Route path="compose" element={<Compose />} />
          <Route path="accounts" element={<Accounts />} />
          <Route path="delivery" element={<DeliveryLog />} />
          <Route path="translate" element={<Translate />} />
          <Route path="analytics" element={<Analytics />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
