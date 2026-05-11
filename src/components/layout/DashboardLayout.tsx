import { useState, useEffect } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useThemeStore } from '@/store/themeStore'
import { LayoutDashboard, Users, BarChart3, Leaf, Bug, ShoppingBag, ShoppingCart, Settings, LogOut, Menu, X, Sun, Moon, ChevronRight, UserCheck } from 'lucide-react'

const NAV = [
  { g:'Platform', items:[
    {to:'/', icon:LayoutDashboard, label:'Dashboard'},
    {to:'/farmers', icon:Users, label:'Farmers'},
    {to:'/consumers', icon:UserCheck, label:'Consumers'},
    {to:'/analytics', icon:BarChart3, label:'Analytics'},
  ]},
  { g:'Master Data', items:[
    {to:'/crop-types', icon:Leaf, label:'Crop Types'},
    {to:'/diseases', icon:Bug, label:'Diseases'},
  ]},
  { g:'Marketplace', items:[
    {to:'/marketplace', icon:ShoppingBag, label:'Products'},
    {to:'/orders', icon:ShoppingCart, label:'Orders'},
  ]},
  { g:'System', items:[
    {to:'/settings', icon:Settings, label:'Settings'},
  ]},
]

export default function DashboardLayout() {
  const { user, logout } = useAuthStore()
  const { theme, toggleTheme } = useThemeStore()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  useEffect(() => { document.documentElement.className = theme }, [theme])

  return (
    <div className="flex h-screen overflow-hidden" style={{ background:'var(--bg)' }}>
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-56 flex flex-col transition-transform duration-300 ${open?'translate-x-0':'-translate-x-full'} lg:relative lg:translate-x-0`}
        style={{ background:'var(--surface)', borderRight:'1px solid var(--border)' }}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 h-14 flex-shrink-0" style={{ borderBottom:'1px solid var(--border)' }}>
          <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white font-black text-xs fd flex-shrink-0" style={{ background:'var(--grad)' }}>AS</div>
          <div className="min-w-0">
            <div className="fd font-bold text-sm truncate" style={{ color:'var(--text)' }}>AgroSphere</div>
            <div className="text-xs" style={{ color:'var(--muted)' }}>Admin</div>
          </div>
          <button className="ml-auto lg:hidden btn btn-ghost btn-icon btn-sm p-1" onClick={() => setOpen(false)}><X size={14}/></button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-1">
          {NAV.map(g => (
            <div key={g.g}>
              <div className="nav-group-lbl">{g.g}</div>
              {g.items.map(({ to, icon:Icon, label }) => (
                <NavLink key={to} to={to} end={to==='/'} onClick={() => setOpen(false)}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                  {({ isActive }) => (
                    <><Icon size={14}/><span className="flex-1 truncate">{label}</span>
                    {isActive && <ChevronRight size={11} style={{ color:'var(--accent2)' }}/>}</>
                  )}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-2 py-3 flex-shrink-0" style={{ borderTop:'1px solid var(--border)' }}>
          <div className="flex items-center gap-2 px-2 mb-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background:'var(--grad)' }}>
              {user?.name?.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-semibold truncate" style={{ color:'var(--text)' }}>{user?.name}</div>
              <div className="text-xs" style={{ color:'var(--muted)' }}>Super Admin</div>
            </div>
          </div>
          <div className="flex gap-1">
            <button onClick={toggleTheme} className="btn btn-ghost btn-sm flex-1 text-xs">
              {theme==='dark'?<><Sun size={12}/>Light</>:<><Moon size={12}/>Dark</>}
            </button>
            <button onClick={() => { logout(); navigate('/login') }} className="btn btn-danger btn-icon btn-sm"><LogOut size={13}/></button>
          </div>
        </div>
      </aside>

      {open && <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setOpen(false)}/>}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex items-center gap-3 px-5 h-14 flex-shrink-0" style={{ background:'var(--surface)', borderBottom:'1px solid var(--border)' }}>
          <button className="lg:hidden btn btn-ghost btn-icon" onClick={() => setOpen(true)}><Menu size={16}/></button>
          <div className="flex-1"/>
          <span className="badge b-green" style={{ fontSize:'10px' }}>● Live</span>
          <button onClick={toggleTheme} className="btn btn-ghost btn-icon">{theme==='dark'?<Sun size={14}/>:<Moon size={14}/>}</button>
        </header>
        <main className="flex-1 overflow-y-auto p-6"><Outlet/></main>
      </div>
    </div>
  )
}
