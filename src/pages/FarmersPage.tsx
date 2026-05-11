import { useEffect, useState } from 'react'
import { adminApi } from '@/services/api'
import { resolveImageUrl } from '@/components/common/ImageUpload'
import { Plus, Pencil, Trash2, UserCheck, UserX, Key, Eye, Search, RefreshCw } from 'lucide-react'
import toast from 'react-hot-toast'
import Modal from '@/components/common/Modal'

/* ── Field input — defined OUTSIDE component to prevent remount on every keystroke ── */
interface FieldProps {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
  required?: boolean
  placeholder?: string
}
function FormField({ label, value, onChange, type = 'text', required = false, placeholder }: FieldProps) {
  return (
    <div>
      <label className="lbl">{label}{required && <span style={{ color:'var(--red)',marginLeft:2 }}>*</span>}</label>
      <input
        type={type}
        className="inp"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={type === 'password' ? 'new-password' : 'off'}
      />
    </div>
  )
}

const EF = { name:'', email:'', password:'', phoneNumber:'', district:'', state:'Andhra Pradesh', farmName:'' }

export default function FarmersPage() {
  const [farmers, setFarmers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [modal, setModal] = useState<'create'|'edit'|'detail'|'pw'|null>(null)
  const [sel, setSel] = useState<any>(null)
  const [form, setForm] = useState<any>(EF)
  const [pw, setPw] = useState('')
  const [saving, setSaving] = useState(false)

  const upd = (k: string) => (v: string) => setForm((f: any) => ({ ...f, [k]: v }))

  const load = () => {
    setLoading(true)
    adminApi.getFarmers()
      .then(r => setFarmers(r.data.data || []))
      .catch(() => setFarmers([
        { id:1, name:'Venkat Rao',    email:'venkat@farm.com',  phoneNumber:'9876543210', isActive:true,  tenant:{ name:"Venkat's Farm",  district:'Krishna', state:'AP' } },
        { id:2, name:'Raju Reddy',    email:'raju@farm.com',    phoneNumber:'9876543211', isActive:true,  tenant:{ name:"Raju's Farm",    district:'Guntur',  state:'AP' } },
        { id:3, name:'Lakshmi Devi', email:'lakshmi@farm.com', phoneNumber:'9876543212', isActive:false, tenant:{ name:"Lakshmi's Farm", district:'Nellore', state:'AP' } },
      ]))
      .finally(() => setLoading(false))
  }
  useEffect(() => { load() }, [])

  const openCreate = () => { setForm(EF); setModal('create') }
  const openEdit   = (f: any) => {
    setSel(f)
    setForm({ name:f.name, email:f.email, password:'', phoneNumber:f.phoneNumber||'', district:f.tenant?.district||'', state:f.tenant?.state||'', farmName:f.tenant?.name||'' })
    setModal('edit')
  }

  const save = async () => {
    setSaving(true)
    try {
      if (modal === 'create') { await adminApi.createFarmer(form); toast.success('Farmer created ✅') }
      else { await adminApi.updateFarmer(sel.id, form); toast.success('Updated!') }
      setModal(null); load()
    } catch (e: any) { toast.error(e?.response?.data?.message || 'Failed') }
    finally { setSaving(false) }
  }

  const del    = async (id: number) => { if (!confirm('Delete farmer?')) return; try { await adminApi.deleteFarmer(id); toast.success('Deleted'); load() } catch { toast.error('Failed') } }
  const toggle = async (f: any)     => { try { await adminApi.toggleFarmer(f.id); toast.success(f.isActive ? 'Deactivated' : 'Activated'); load() } catch { toast.error('Failed') } }
  const resetPw = async () => {
    if (!pw.trim()) return
    try { await adminApi.resetPassword(sel.id, pw); toast.success('Password reset!'); setModal(null) }
    catch { toast.error('Failed') }
  }

  const filtered = farmers.filter(f =>
    f.name?.toLowerCase().includes(search.toLowerCase()) ||
    f.email?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-5 fade-in">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="ph-title">Farmers</h1>
          <p className="ph-sub">{farmers.length} registered · {farmers.filter(f => f.isActive).length} active</p>
        </div>
        <div className="flex gap-2 items-center">
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color:'var(--muted)' }}/>
            <input className="inp pl-9" style={{ width:200, fontSize:13 }} placeholder="Search farmers..." value={search} onChange={e => setSearch(e.target.value)}/>
          </div>
          <button className="btn btn-ghost btn-icon btn-sm" onClick={load}><RefreshCw size={13}/></button>
          <button className="btn btn-primary btn-sm" onClick={openCreate}><Plus size={13}/>Add Farmer</button>
        </div>
      </div>

      {/* Table */}
      <div className="card" style={{ padding:0, overflow:'hidden' }}>
        <table>
          <thead><tr><th>Farmer</th><th>Contact</th><th>Farm</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {loading
              ? <tr><td colSpan={5} className="text-center py-14" style={{ color:'var(--muted)' }}>Loading...</td></tr>
              : filtered.length === 0
              ? <tr><td colSpan={5} className="text-center py-14" style={{ color:'var(--muted)' }}>No farmers found</td></tr>
              : filtered.map(f => (
                <tr key={f.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center font-bold text-sm text-white overflow-hidden" style={{ background:'var(--grad)' }}>
                        {f.profileImage ? <img src={resolveImageUrl(f.profileImage)} className="w-full h-full object-cover" alt=""/> : f.name?.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-sm" style={{ color:'var(--text)' }}>{f.name}</div>
                        <div className="text-xs" style={{ color:'var(--muted)' }}>{f.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="text-xs" style={{ color:'var(--text2)' }}>{f.phoneNumber || '—'}</span></td>
                  <td><span className="text-sm" style={{ color:'var(--text2)' }}>{f.tenant?.name || '—'} {f.tenant?.district ? `· ${f.tenant.district}` : ''}</span></td>
                  <td><span className={`badge ${f.isActive ? 'badge-green' : 'badge-red'}`}>{f.isActive ? 'Active' : 'Inactive'}</span></td>
                  <td>
                    <div className="flex gap-1">
                      <button className="btn btn-ghost btn-icon btn-sm" title="View" onClick={() => { setSel(f); setModal('detail') }}><Eye size={13}/></button>
                      <button className="btn btn-ghost btn-icon btn-sm" title="Edit" onClick={() => openEdit(f)}><Pencil size={13}/></button>
                      <button className="btn btn-ghost btn-icon btn-sm" title="Reset password" onClick={() => { setSel(f); setPw(''); setModal('pw') }}><Key size={13}/></button>
                      <button className={`btn btn-icon btn-sm ${f.isActive ? 'btn-danger' : 'btn-success'}`} onClick={() => toggle(f)}>
                        {f.isActive ? <UserX size={13}/> : <UserCheck size={13}/>}
                      </button>
                      <button className="btn btn-danger btn-icon btn-sm" onClick={() => del(f.id)}><Trash2 size={13}/></button>
                    </div>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>

      {/* Create / Edit Modal */}
      <Modal open={modal === 'create' || modal === 'edit'} onClose={() => setModal(null)} title={modal === 'create' ? 'Create New Farmer' : 'Edit Farmer'}>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Full Name"  value={form.name}        onChange={upd('name')}        required placeholder="e.g. Ravi Kumar"/>
            <FormField label="Email"      value={form.email}       onChange={upd('email')}       type="email" required placeholder="farmer@email.com"/>
          </div>
          {modal === 'create' && (
            <FormField label="Password"  value={form.password}    onChange={upd('password')}    type="password" required placeholder="Min 8 characters"/>
          )}
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Phone Number" value={form.phoneNumber} onChange={upd('phoneNumber')} placeholder="10-digit number"/>
            <FormField label="Farm Name"    value={form.farmName}   onChange={upd('farmName')}   placeholder="e.g. Krishna Farms"/>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="District" value={form.district} onChange={upd('district')} placeholder="e.g. Guntur"/>
            <FormField label="State"    value={form.state}    onChange={upd('state')}    placeholder="Andhra Pradesh"/>
          </div>
          {modal === 'create' && (
            <div className="p-3 rounded-xl text-xs" style={{ background:'var(--accent-l)', color:'var(--accent2)' }}>
              ℹ️ Farmer will login with this email & password. Only admin can create farmer accounts.
            </div>
          )}
          <div className="flex gap-2 pt-1">
            <button className="btn btn-primary flex-1" onClick={save} disabled={saving}>
              {saving ? 'Saving...' : modal === 'create' ? 'Create Farmer' : 'Save Changes'}
            </button>
            <button className="btn btn-ghost flex-1" onClick={() => setModal(null)}>Cancel</button>
          </div>
        </div>
      </Modal>

      {/* Detail Modal */}
      <Modal open={modal === 'detail' && !!sel} onClose={() => setModal(null)} title="Farmer Details">
        {sel && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-xl" style={{ background:'var(--card2)' }}>
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-2xl text-white flex-shrink-0 overflow-hidden" style={{ background:'var(--grad)' }}>
                {sel.profileImage ? <img src={resolveImageUrl(sel.profileImage)} className="w-full h-full object-cover" alt=""/> : sel.name?.charAt(0)}
              </div>
              <div>
                <div className="fd font-bold text-lg" style={{ color:'var(--text)' }}>{sel.name}</div>
                <div className="text-sm" style={{ color:'var(--muted)' }}>{sel.email}</div>
                <span className={`badge ${sel.isActive ? 'badge-green' : 'badge-red'} mt-1`}>{sel.isActive ? 'Active' : 'Inactive'}</span>
              </div>
            </div>
            <div>
              {[['Phone', sel.phoneNumber||'—'], ['Farm', sel.tenant?.name||'—'], ['District', sel.tenant?.district||'—'], ['State', sel.tenant?.state||'—']].map(([k,v]) => (
                <div key={k} className="dr"><span className="dk">{k}</span><span className="dv">{v}</span></div>
              ))}
            </div>
            <div className="flex gap-2">
              <button className="btn btn-ghost flex-1" onClick={() => openEdit(sel)}>Edit</button>
              <button className="btn btn-ghost flex-1" onClick={() => { setSel(sel); setPw(''); setModal('pw') }}>Reset Password</button>
            </div>
          </div>
        )}
      </Modal>

      {/* Reset PW Modal */}
      <Modal open={modal === 'pw' && !!sel} onClose={() => setModal(null)} title={`Reset — ${sel?.name}`}>
        <div className="space-y-3">
          <p className="text-sm" style={{ color:'var(--text2)' }}>Set a new password for this farmer account.</p>
          <FormField label="New Password" value={pw} onChange={setPw} type="password" placeholder="Min 8 characters"/>
          <div className="flex gap-2 pt-1">
            <button className="btn btn-primary flex-1" onClick={resetPw} disabled={pw.length < 4}>Reset Password</button>
            <button className="btn btn-ghost flex-1" onClick={() => setModal(null)}>Cancel</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
