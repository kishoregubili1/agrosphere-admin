import {useEffect,useState} from 'react'
import {adminApi} from '@/services/api'
import {Users,Sprout,ShoppingCart,TrendingUp,AlertTriangle,Activity} from 'lucide-react'
import {AreaChart,Area,XAxis,YAxis,Tooltip,ResponsiveContainer,PieChart,Pie,Cell} from 'recharts'

const REV=[{m:'Oct',r:58000,o:240},{m:'Nov',r:51000,o:210},{m:'Dec',r:73000,o:310},{m:'Jan',r:89000,o:380},{m:'Feb',r:96000,o:420},{m:'Mar',r:48000,o:180}]
const CROPS=[{n:'Paddy',v:32,c:'#7c3aed'},{n:'Coconut',v:24,c:'#2563eb'},{n:'Tomato',v:18,c:'#10b981'},{n:'Chilli',v:14,c:'#f59e0b'},{n:'Others',v:12,c:'#64748b'}]

export default function DashboardPage(){
  const [stats,setStats]=useState<any>(null)
  useEffect(()=>{adminApi.getStats().then(r=>setStats(r.data.data)).catch(()=>setStats({totalFarmers:142,totalConsumers:89,totalCrops:867,totalOrders:2341,totalRevenue:480000,totalProducts:234}))}, [])

  const cards=[
    {label:'Total Farmers',value:stats?.totalFarmers??'—',icon:Users,color:'var(--accent2)',bg:'var(--accent-low)',change:'+12 this month'},
    {label:'Active Crops',value:stats?.totalCrops??'—',icon:Sprout,color:'var(--green)',bg:'rgba(16,185,129,.1)',change:'+48 this week'},
    {label:'Total Orders',value:stats?.totalOrders??'—',icon:ShoppingCart,color:'var(--sky)',bg:'rgba(56,189,248,.1)',change:'+124 today'},
    {label:'Revenue',value:stats?.totalRevenue?`₹${(stats.totalRevenue/100000).toFixed(1)}L`:'—',icon:TrendingUp,color:'var(--amber)',bg:'rgba(245,158,11,.1)',change:'↑23% this month'},
  ]
  return(
    <div className="space-y-5 fade-in">
      <div><h1 className="page-title">Platform Overview</h1><p className="page-sub">Welcome back · All systems operational</p></div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(c=>(
          <div key={c.label} className="card stat-bar">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{background:c.bg}}><c.icon size={18} style={{color:c.color}}/></div>
            <div className="font-display text-2xl font-bold mb-0.5" style={{color:'var(--text)'}}>{c.value}</div>
            <div className="text-xs mb-1.5" style={{color:'var(--muted)'}}>{c.label}</div>
            <div className="text-xs font-semibold" style={{color:c.color}}>{c.change}</div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-bold" style={{color:'var(--text)'}}>Revenue Trend</h3>
            <span className="badge badge-violet">Last 6 months</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={REV}>
              <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3}/><stop offset="95%" stopColor="#7c3aed" stopOpacity={0}/></linearGradient></defs>
              <XAxis dataKey="m" tick={{fontSize:11,fill:'var(--muted)'}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fontSize:11,fill:'var(--muted)'}} axisLine={false} tickLine={false} tickFormatter={v=>`₹${v/1000}k`}/>
              <Tooltip contentStyle={{background:'var(--card)',border:'1px solid var(--border2)',borderRadius:10,fontSize:12}} formatter={(v:any)=>[`₹${v.toLocaleString('en-IN')}`,'']}/>
              <Area type="monotone" dataKey="r" stroke="#7c3aed" strokeWidth={2} fill="url(#g)"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 className="font-display font-bold mb-3" style={{color:'var(--text)'}}>Crop Distribution</h3>
          <ResponsiveContainer width="100%" height={130}>
            <PieChart><Pie data={CROPS} cx="50%" cy="50%" innerRadius={40} outerRadius={60} paddingAngle={3} dataKey="v">
              {CROPS.map((e,i)=><Cell key={i} fill={e.c}/>)}
            </Pie><Tooltip contentStyle={{background:'var(--card)',border:'1px solid var(--border2)',borderRadius:8,fontSize:11}}/></PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-1">
            {CROPS.map(c=><div key={c.n} className="flex items-center justify-between text-xs"><div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{background:c.c}}/><span style={{color:'var(--text2)'}}>{c.n}</span></div><span className="font-bold" style={{color:'var(--text)'}}>{c.v}%</span></div>)}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card">
          <div className="flex items-center gap-2 mb-4"><AlertTriangle size={15} style={{color:'var(--amber)'}}/><h3 className="font-display font-bold" style={{color:'var(--text)'}}>Disease Alerts</h3><span className="badge badge-amber ml-auto">3 active</span></div>
          {[{crop:'Paddy',disease:'Leaf Blight',farmer:'Raju Reddy',sev:'HIGH'},{crop:'Coconut',disease:'Root Rot',farmer:'Venkat Rao',sev:'CRITICAL'},{crop:'Tomato',disease:'Aphids',farmer:'Suresh B',sev:'MEDIUM'}].map((a,i)=>(
            <div key={i} className="flex items-center gap-3 py-2.5" style={{borderBottom:i<2?'1px solid var(--border)':'none'}}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{background:'rgba(244,63,94,.1)'}}><AlertTriangle size={14} style={{color:'var(--red)'}}/></div>
              <div className="flex-1"><div className="text-sm font-semibold" style={{color:'var(--text)'}}>{a.crop} — {a.disease}</div><div className="text-xs" style={{color:'var(--muted)'}}>{a.farmer}</div></div>
              <span className={`badge ${SEV_C[a.sev]}`}>{a.sev}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="flex items-center gap-2 mb-4"><Activity size={15} style={{color:'var(--green)'}}/><h3 className="font-display font-bold" style={{color:'var(--text)'}}>Recent Registrations</h3></div>
          {[{name:'Kondaiah V',role:'FARMER',time:'2 hrs ago',dist:'Krishna'},{name:'Srinivas K',role:'CONSUMER',time:'4 hrs ago',dist:'Hyderabad'},{name:'Lakshmi D',role:'FARMER',time:'6 hrs ago',dist:'Guntur'},{name:'Ramaiah P',role:'FARMER',time:'1 day ago',dist:'W. Godavari'}].map((u,i)=>(
            <div key={i} className="flex items-center gap-3 py-2.5" style={{borderBottom:i<3?'1px solid var(--border)':'none'}}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs text-white" style={{background:'var(--grad)'}}>{u.name.charAt(0)}</div>
              <div className="flex-1"><div className="text-sm font-semibold" style={{color:'var(--text)'}}>{u.name}</div><div className="text-xs" style={{color:'var(--muted)'}}>{u.dist}</div></div>
              <div className="text-right"><span className={`badge ${u.role==='FARMER'?'badge-green':'badge-sky'}`}>{u.role}</span><div className="text-xs mt-0.5" style={{color:'var(--muted)'}}>{u.time}</div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
const SEV_C:any={HIGH:'badge-rose',CRITICAL:'badge-red',MEDIUM:'badge-amber',LOW:'badge-sky'}
