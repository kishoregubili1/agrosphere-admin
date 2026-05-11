import { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, PieChart, Pie, Cell, AreaChart, Area, Legend } from 'recharts'
import { adminApi } from '@/services/api'
import { TrendingUp, Users, ShoppingCart, Sprout, MapPin, Package, IndianRupee, Activity } from 'lucide-react'

const TT = { contentStyle: { background: 'var(--card)', border: '1px solid var(--border2)', borderRadius: 10, fontSize: 12, color: 'var(--text)' } }
const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#f43f5e', '#a78bfa', '#14b8a6', '#f97316', '#ec4899']

const DEMO_MONTHLY = [
  { m: 'Oct', farmers: 14, consumers: 20, orders: 240, revenue: 58000 },
  { m: 'Nov', farmers: 11, consumers: 16, orders: 210, revenue: 51000 },
  { m: 'Dec', farmers: 19, consumers: 28, orders: 310, revenue: 73000 },
  { m: 'Jan', farmers: 22, consumers: 35, orders: 380, revenue: 89000 },
  { m: 'Feb', farmers: 18, consumers: 29, orders: 420, revenue: 96000 },
  { m: 'Mar', farmers: 8, consumers: 12, orders: 180, revenue: 48000 },
]
const DEMO_CROP_REV = [
  { crop: 'Coconut 🥥', revenue: 145000, orders: 420 },
  { crop: 'Paddy 🌾', revenue: 98000, orders: 310 },
  { crop: 'Tomato 🍅', revenue: 72000, orders: 280 },
  { crop: 'Chilli 🌶️', revenue: 64000, orders: 190 },
  { crop: 'Mango 🥭', revenue: 51000, orders: 120 },
  { crop: 'Banana 🍌', revenue: 43000, orders: 210 },
]
const DEMO_DISTRICTS = [
  { district: 'Guntur', farmers: 42, revenue: 180000 },
  { district: 'Krishna', farmers: 35, revenue: 145000 },
  { district: 'Kurnool', farmers: 28, revenue: 98000 },
  { district: 'Nellore', farmers: 21, revenue: 76000 },
  { district: 'Kadapa', farmers: 16, revenue: 54000 },
]
const DEMO_ORDER_STATUS = [
  { name: 'Delivered', value: 68, color: '#22c55e' },
  { name: 'In Transit', value: 15, color: '#38bdf8' },
  { name: 'Processing', value: 10, color: '#a78bfa' },
  { name: 'Pending', value: 5, color: '#f59e0b' },
  { name: 'Cancelled', value: 2, color: '#f43f5e' },
]
const DEMO_CATEGORY = [
  { cat: 'Vegetables', revenue: 245000, pct: 32 },
  { cat: 'Fruits', revenue: 210000, pct: 27 },
  { cat: 'Grains', revenue: 168000, pct: 22 },
  { cat: 'Spices', revenue: 98000, pct: 13 },
  { cat: 'Dairy', revenue: 46000, pct: 6 },
]

export default function AnalyticsPage() {
  const [stats, setStats] = useState<any>(null)
  const [tab, setTab] = useState<'overview' | 'crops' | 'districts' | 'orders'>('overview')

  useEffect(() => {
    adminApi.getStats().then(r => setStats(r.data.data)).catch(() =>
      setStats({ totalFarmers: 142, totalConsumers: 387, totalCrops: 867, totalOrders: 2341, totalRevenue: 480000, totalProducts: 234, activeOrders: 156, fulfillmentRate: 94.2 })
    )
  }, [])

  const KPI = stats ? [
    { label: 'Total Revenue', value: `₹${((stats.totalRevenue || 480000) / 100000).toFixed(1)}L`, icon: IndianRupee, color: '#22c55e', bg: 'rgba(34,197,94,.1)', change: '+23%', sub: 'vs last month' },
    { label: 'Total Farmers', value: stats.totalFarmers || 142, icon: Users, color: '#3b82f6', bg: 'rgba(59,130,246,.1)', change: '+12', sub: 'this month' },
    { label: 'Consumers', value: stats.totalConsumers || 387, icon: Users, color: '#f59e0b', bg: 'rgba(245,158,11,.1)', change: '+48', sub: 'this week' },
    { label: 'Total Orders', value: (stats.totalOrders || 2341).toLocaleString(), icon: ShoppingCart, color: '#a78bfa', bg: 'rgba(167,139,250,.1)', change: '+124', sub: 'today' },
    { label: 'Active Crops', value: stats.totalCrops || 867, icon: Sprout, color: '#14b8a6', bg: 'rgba(20,184,166,.1)', change: '+35', sub: 'this season' },
    { label: 'Fulfillment Rate', value: `${stats.fulfillmentRate || 94.2}%`, icon: Activity, color: '#f97316', bg: 'rgba(249,115,22,.1)', change: '+2.1%', sub: 'improvement' },
  ] : []

  return (
    <div className="space-y-5 fade-in">
      <div><h1 className="page-title">Analytics Dashboard</h1><p className="page-sub">Platform-wide performance · Andhra Pradesh AgroSphere</p></div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {KPI.map(k => (
          <div key={k.label} className="card" style={{ padding: 16 }}>
            <div className="flex items-start justify-between mb-2">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: k.bg }}>
                <k.icon size={18} style={{ color: k.color }} />
              </div>
              <span className="text-xs font-bold px-2 py-1 rounded-lg" style={{ background: 'rgba(34,197,94,.1)', color: 'var(--accent2)' }}>{k.change}</span>
            </div>
            <div className="font-display text-2xl font-black" style={{ color: 'var(--text)' }}>{k.value}</div>
            <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{k.label}</div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        {[{ k: 'overview', l: '📊 Overview' }, { k: 'crops', l: '🌾 Crops' }, { k: 'districts', l: '📍 Districts' }, { k: 'orders', l: '🛒 Orders' }].map(t => (
          <button key={t.k} onClick={() => setTab(t.k as any)} className="tab"
            style={{ ...(tab === t.k ? { background: 'var(--accent-l)', color: 'var(--accent2)', borderColor: 'var(--accent-border)' } : {}) }}>
            {t.l}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="space-y-4">
          {/* Revenue & Orders Trend */}
          <div className="card">
            <h3 className="font-display font-bold mb-4" style={{ color: 'var(--text)' }}>📈 Revenue & Order Trends (6 Months)</h3>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={DEMO_MONTHLY}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="m" tick={{ fontSize: 11, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
                <Tooltip {...TT} />
                <Area type="monotone" dataKey="revenue" stroke="#22c55e" fill="url(#rev)" strokeWidth={2} name="Revenue (₹)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Registrations */}
            <div className="card">
              <h3 className="font-display font-bold mb-4" style={{ color: 'var(--text)' }}>👥 Monthly Registrations</h3>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={DEMO_MONTHLY}>
                  <XAxis dataKey="m" tick={{ fontSize: 11, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
                  <Tooltip {...TT} />
                  <Bar dataKey="farmers" fill="#7c3aed" radius={[4, 4, 0, 0]} name="Farmers" />
                  <Bar dataKey="consumers" fill="#2563eb" radius={[4, 4, 0, 0]} name="Consumers" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Order Status Pie */}
            <div className="card">
              <h3 className="font-display font-bold mb-4" style={{ color: 'var(--text)' }}>📦 Order Status Distribution</h3>
              <div className="flex items-center gap-4">
                <PieChart width={140} height={140}>
                  <Pie data={DEMO_ORDER_STATUS} cx={65} cy={65} innerRadius={40} outerRadius={65} paddingAngle={2} dataKey="value">
                    {DEMO_ORDER_STATUS.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Pie>
                </PieChart>
                <div className="space-y-2 flex-1">
                  {DEMO_ORDER_STATUS.map(s => (
                    <div key={s.name} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                        <span style={{ color: 'var(--text2)' }}>{s.name}</span>
                      </div>
                      <span className="font-bold" style={{ color: 'var(--text)' }}>{s.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Category Revenue */}
          <div className="card">
            <h3 className="font-display font-bold mb-4" style={{ color: 'var(--text)' }}>🛒 Revenue by Category</h3>
            <div className="space-y-3">
              {DEMO_CATEGORY.map((c, i) => (
                <div key={c.cat}>
                  <div className="flex justify-between text-sm mb-1">
                    <span style={{ color: 'var(--text)' }}>{c.cat}</span>
                    <span className="font-bold" style={{ color: 'var(--accent2)' }}>₹{(c.revenue / 1000).toFixed(0)}K ({c.pct}%)</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--card2)' }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${c.pct}%`, background: COLORS[i] }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'crops' && (
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-display font-bold mb-4" style={{ color: 'var(--text)' }}>🌾 Top Crops by Revenue</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={DEMO_CROP_REV} layout="vertical">
                <XAxis type="number" tick={{ fontSize: 11, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="crop" tick={{ fontSize: 11, fill: 'var(--muted)' }} axisLine={false} tickLine={false} width={90} />
                <Tooltip {...TT} />
                <Bar dataKey="revenue" fill="#22c55e" radius={[0, 6, 6, 0]} name="Revenue (₹)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="card">
            <h3 className="font-display font-bold mb-4" style={{ color: 'var(--text)' }}>📦 Orders by Crop</h3>
            <div className="space-y-2">
              {DEMO_CROP_REV.map((c, i) => (
                <div key={c.crop} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'var(--card2)' }}>
                  <span className="font-mono text-xs font-bold w-5 text-center" style={{ color: 'var(--muted)' }}>#{i + 1}</span>
                  <span className="flex-1 text-sm font-medium" style={{ color: 'var(--text)' }}>{c.crop}</span>
                  <span className="text-sm" style={{ color: 'var(--sky)' }}>{c.orders} orders</span>
                  <span className="text-sm font-bold" style={{ color: 'var(--accent2)' }}>₹{(c.revenue / 1000).toFixed(0)}K</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'districts' && (
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-display font-bold mb-4" style={{ color: 'var(--text)' }}>📍 District-wise Farmer Distribution</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={DEMO_DISTRICTS}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="district" tick={{ fontSize: 11, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
                <Tooltip {...TT} />
                <Bar dataKey="farmers" fill="#7c3aed" radius={[6, 6, 0, 0]} name="Farmers" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: 'var(--card2)', borderBottom: '1px solid var(--border)' }}>
                  {['District', 'Farmers', 'Revenue', 'Avg/Farmer'].map(h => (
                    <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 12, fontWeight: 700, color: 'var(--muted)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DEMO_DISTRICTS.map((d, i) => (
                  <tr key={d.district} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
                      <MapPin size={12} style={{ display: 'inline', color: 'var(--accent)', marginRight: 6 }} />{d.district}
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: 13, color: 'var(--text2)' }}>{d.farmers}</td>
                    <td style={{ padding: '12px 16px', fontSize: 13, fontWeight: 700, color: 'var(--accent2)' }}>₹{(d.revenue / 1000).toFixed(0)}K</td>
                    <td style={{ padding: '12px 16px', fontSize: 13, color: 'var(--muted)' }}>₹{Math.round(d.revenue / d.farmers).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-display font-bold mb-4" style={{ color: 'var(--text)' }}>📦 Monthly Order Volume</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={DEMO_MONTHLY}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="m" tick={{ fontSize: 11, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--muted)' }} axisLine={false} tickLine={false} />
                <Tooltip {...TT} />
                <Line type="monotone" dataKey="orders" stroke="#38bdf8" strokeWidth={2.5} dot={{ fill: '#38bdf8', r: 4 }} name="Orders" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Total Orders', value: '2,341', color: 'var(--sky)', icon: '📦' },
              { label: 'Delivered', value: '1,591 (68%)', color: 'var(--green)', icon: '✅' },
              { label: 'Avg Order Value', value: '₹1,240', color: 'var(--amber)', icon: '💰' },
              { label: 'Fulfillment Rate', value: '94.2%', color: 'var(--accent2)', icon: '⚡' },
            ].map(s => (
              <div key={s.label} className="card" style={{ padding: 16, textAlign: 'center' }}>
                <div className="text-3xl mb-1">{s.icon}</div>
                <div className="font-display text-xl font-black" style={{ color: s.color }}>{s.value}</div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
