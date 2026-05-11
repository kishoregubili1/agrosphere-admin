import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useThemeStore } from '@/store/themeStore'
import { authApi } from '@/services/api'
import { Eye, EyeOff, Sun, Moon } from 'lucide-react'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const [email, setEmail] = useState('admin@agrosphere.in')
  const [pass, setPass] = useState('Admin@123')
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const { login } = useAuthStore()
  const { theme, toggleTheme } = useThemeStore()
  const navigate = useNavigate()
  useEffect(() => { document.documentElement.className = theme }, [theme])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await authApi.login({ email, password: pass })
      const d = res.data.data || res.data
      if (d.role !== 'SUPER_ADMIN') { toast.error('Admin access only'); return }
      login({ token: d.token, userId: d.userId, name: d.name, email: d.email, role: d.role })
      navigate('/')
    } catch (err: any) {
      toast.error(err?.response?.data?.message || 'Login failed')
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background:'var(--bg)' }}>
      <button className="fixed top-4 right-4 btn btn-ghost btn-icon" onClick={toggleTheme}>
        {theme==='dark'?<Sun size={16}/>:<Moon size={16}/>}
      </button>
      <div className="w-full max-w-sm fade-in space-y-6">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-black text-xl mx-auto mb-4 fd" style={{ background:'var(--grad)' }}>AS</div>
          <h1 className="fd font-black text-2xl" style={{ color:'var(--text)' }}>AgroSphere Admin</h1>
          <p className="text-sm mt-1" style={{ color:'var(--muted)' }}>Platform control center</p>
        </div>
        <form onSubmit={submit} className="card space-y-4">
          <div><label className="lbl">Email</label><input type="email" className="inp" value={email} onChange={e=>setEmail(e.target.value)} required/></div>
          <div><label className="lbl">Password</label>
            <div className="relative">
              <input type={show?'text':'password'} className="inp pr-10" value={pass} onChange={e=>setPass(e.target.value)} required/>
              <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2" onClick={()=>setShow(!show)}>
                {show?<EyeOff size={14} style={{color:'var(--muted)'}}/>:<Eye size={14} style={{color:'var(--muted)'}}/>}
              </button>
            </div>
          </div>
          <button type="submit" className="btn btn-p w-full justify-center py-3" disabled={loading}>
            {loading?'Signing in...':'Sign In →'}
          </button>
        </form>
        <p className="text-center text-xs" style={{ color:'var(--muted)' }}>
          Default: admin@agrosphere.in / Admin@123
        </p>
      </div>
    </div>
  )
}
