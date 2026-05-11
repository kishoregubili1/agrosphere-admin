import {useThemeStore} from '@/store/themeStore'
import {useAuthStore} from '@/store/authStore'
import {Sun,Moon,Database,Shield} from 'lucide-react'
export default function SettingsPage(){
  const {theme,toggleTheme}=useThemeStore();const {user}=useAuthStore()
  return(
    <div className="space-y-5 fade-in max-w-xl">
      <div><h1 className="page-title">Settings</h1><p className="page-sub">Platform configuration</p></div>
      <div className="card space-y-3"><div className="flex items-center gap-2 mb-2"><Shield size={15} style={{color:'var(--accent2)'}}/><h3 className="font-display font-semibold" style={{color:'var(--text)'}}>Account</h3></div>
        {[['Name',user?.name||'—'],['Email',user?.email||'—'],['Role','Super Administrator']].map(([k,v])=>(
          <div key={k} className="detail-row"><span className="detail-key">{k}</span><span className="detail-val">{v}</span></div>
        ))}
      </div>
      <div className="card"><div className="flex items-center gap-2 mb-4"><Sun size={15} style={{color:'var(--amber)'}}/><h3 className="font-display font-semibold" style={{color:'var(--text)'}}>Appearance</h3></div>
        <div className="flex items-center justify-between">
          <div><div className="text-sm font-semibold" style={{color:'var(--text)'}}>Theme Mode</div><div className="text-xs" style={{color:'var(--muted)'}}>{theme==='dark'?'Dark Mode':'Light Mode'} active</div></div>
          <button className="btn btn-ghost btn-sm" onClick={toggleTheme}>{theme==='dark'?<><Sun size={13}/>Switch to Light</>:<><Moon size={13}/>Switch to Dark</>}</button>
        </div>
      </div>
      <div className="card"><div className="flex items-center gap-2 mb-4"><Database size={15} style={{color:'var(--sky)'}}/><h3 className="font-display font-semibold" style={{color:'var(--text)'}}>API Status</h3></div>
        {[['Backend','localhost:8080','Connected'],['Database','PostgreSQL','Connected'],['Auth','JWT','Active']].map(([k,v,s])=>(
          <div key={k} className="detail-row"><div><span className="detail-val">{k}</span><span className="font-mono text-xs ml-2" style={{color:'var(--muted)'}}>{v}</span></div><span className="badge badge-green">● {s}</span></div>
        ))}
      </div>
    </div>
  )
}
