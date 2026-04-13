import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Members from './pages/Members'
import Plans from './pages/Plans'
import Transfers from './pages/Transfers'

function Layout() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h1>Gym Manager</h1>
        <nav>
          <a href="/dashboard" className="nav-link">Dashboard</a>
          <a href="/members" className="nav-link">Members</a>
          <a href="/plans" className="nav-link">Plans</a>
          <a href="/transfers" className="nav-link">Transfers</a>
        </nav>
      </aside>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/members" element={<Members />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/transfers" element={<Transfers />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App