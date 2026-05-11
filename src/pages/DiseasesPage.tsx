import {useEffect,useState} from 'react'
import { resolveImageUrl } from '@/components/common/ImageUpload'
import {adminApi} from '@/services/api'
import {Plus,Pencil,Trash2,Eye,Bug} from 'lucide-react'
import toast from 'react-hot-toast'
import Modal from '@/components/common/Modal'
import ImageUpload from '@/components/common/ImageUpload'

const SEV=['LOW','MEDIUM','HIGH','CRITICAL']
const SEV_C:any={LOW:'badge-sky',MEDIUM:'badge-amber',HIGH:'badge-rose',CRITICAL:'badge-red'}
const EF={name:'',symptoms:'',treatment:'',prevention:'',severity:'MEDIUM',affectedCrops:'',imageUrl:''}

export default function DiseasesPage(){
  const [items,setItems]=useState<any[]>([])
  const [loading,setLoading]=useState(true)
  const [modal,setModal]=useState<'form'|'detail'|null>(null)
  const [sel,setSel]=useState<any>(null)
  const [form,setForm]=useState<any>(EF)
  const [saving,setSaving]=useState(false)

  const load=()=>{adminApi.getDiseases().then(r=>setItems(r.data.data||[])).catch(()=>setItems([
    {id:1,name:'Leaf Blight',severity:'HIGH',affectedCrops:'Paddy,Tomato',symptoms:'Yellow/brown leaf edges turning crispy',treatment:'Copper fungicide spray every 7 days',prevention:'Avoid overwatering, ensure air circulation',imageUrl:''},
    {id:2,name:'Root Rot',severity:'CRITICAL',affectedCrops:'Coconut,Banana',symptoms:'Black roots, wilting, yellowing leaves',treatment:'Improve drainage, remove infected roots',prevention:'Well-draining soil, avoid waterlogging',imageUrl:''},
    {id:3,name:'Aphid Infestation',severity:'MEDIUM',affectedCrops:'Tomato,Chilli',symptoms:'Curling leaves, sticky residue',treatment:'Neem oil spray, insecticidal soap',prevention:'Companion planting, beneficial insects',imageUrl:''},
  ])).finally(()=>setLoading(false))}
  useEffect(()=>{load()},[])

  const openCreate=()=>{setSel(null);setForm(EF);setModal('form')}
  const openEdit=(d:any)=>{setSel(d);setForm({name:d.name,symptoms:d.symptoms||'',treatment:d.treatment||'',prevention:d.prevention||'',severity:d.severity||'MEDIUM',affectedCrops:d.affectedCrops||'',imageUrl:d.imageUrl||''});setModal('form')}
  const openDetail=(d:any)=>{setSel(d);setModal('detail')}

  const save=async()=>{
    if(!form.name.trim()){toast.error('Name required');return}
    setSaving(true)
    try{
      if(sel) await adminApi.updateDisease(sel.id,form)
      else await adminApi.createDisease(form)
      toast.success(sel?'Updated!':'Disease added!');setModal(null);load()
    }catch(e:any){toast.error(e?.response?.data?.message||'Failed')}
    finally{setSaving(false)}
  }
  const del=async(id:number)=>{if(!confirm('Delete?'))return;try{await adminApi.deleteDisease(id);toast.success('Deleted');load()}catch{toast.error('Failed')}}

  return(
    <div className="space-y-5 fade-in">
      <div className="flex items-center justify-between">
        <div><h1 className="page-title">Disease Library</h1><p className="page-sub">Master disease reference · {items.length} entries</p></div>
        <button className="btn btn-primary btn-sm" onClick={openCreate}><Plus size={13}/>Add Disease</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {loading?<div className="col-span-3 text-center py-20" style={{color:'var(--muted)'}}>Loading...</div>
        :items.map(d=>(
          <div key={d.id} className="card card-hover cursor-pointer" onClick={()=>openDetail(d)}>
            <div className="flex items-start gap-3 mb-3">
              <div className="img-thumb flex-shrink-0">
                {d.imageUrl?<img src={resolveImageUrl(d.imageUrl)} alt={d.name} className="w-full h-full object-cover rounded-xl"/>:<Bug size={22} style={{color:'var(--red)'}}/>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-display font-bold text-base" style={{color:'var(--text)'}}>{d.name}</div>
                <span className={`badge ${SEV_C[d.severity]||'badge-gray'} mt-1`}>{d.severity}</span>
              </div>
            </div>
            <div className="text-xs mb-2 line-clamp-2" style={{color:'var(--text2)'}}>{d.symptoms}</div>
            <div className="flex flex-wrap gap-1 mt-2">
              {d.affectedCrops?.split(',').map((c:string)=>(
                <span key={c} className="badge badge-green text-xs">{c.trim()}</span>
              ))}
            </div>
            <div className="flex gap-1 mt-3 pt-3" style={{borderTop:'1px solid var(--border)'}} onClick={e=>e.stopPropagation()}>
              <button className="btn btn-ghost btn-sm flex-1" onClick={()=>openEdit(d)}><Pencil size={12}/>Edit</button>
              <button className="btn btn-danger btn-icon btn-sm" onClick={()=>del(d.id)}><Trash2 size={12}/></button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={modal==='form'} onClose={()=>setModal(null)} title={sel?'Edit Disease':'New Disease'} large>
        <div className="space-y-3">
          <div className="grid grid-cols-5 gap-3">
            <div className="col-span-2"><ImageUpload value={form.imageUrl} onChange={url=>setForm({...form,imageUrl:url})} folder="diseases" label="Disease Image"/></div>
            <div className="col-span-3 space-y-3">
              <div><label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{color:'var(--muted)'}}>Name *</label><input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></div>
              <div><label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{color:'var(--muted)'}}>Severity</label>
                <div className="flex gap-2 flex-wrap">
                  {SEV.map(s=><button key={s} type="button" onClick={()=>setForm({...form,severity:s})} className={`btn btn-sm ${form.severity===s?'btn-primary':'btn-ghost'}`}>{s}</button>)}
                </div>
              </div>
              <div><label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{color:'var(--muted)'}}>Affected Crops (comma separated)</label><input className="input" value={form.affectedCrops} onChange={e=>setForm({...form,affectedCrops:e.target.value})} placeholder="Paddy, Tomato, Chilli"/></div>
            </div>
          </div>
          {[['Symptoms','symptoms'],['Treatment','treatment'],['Prevention','prevention']].map(([l,k])=>(
            <div key={k}><label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{color:'var(--muted)'}}>{l}</label>
              <textarea className="input" value={form[k]||''} onChange={e=>setForm({...form,[k]:e.target.value})}/></div>
          ))}
          <div className="flex gap-2 pt-1">
            <button className="btn btn-primary flex-1" onClick={save} disabled={saving}>{saving?'Saving...':sel?'Update':'Create'}</button>
            <button className="btn btn-ghost flex-1" onClick={()=>setModal(null)}>Cancel</button>
          </div>
        </div>
      </Modal>

      <Modal open={modal==='detail'&&!!sel} onClose={()=>setModal(null)} title="Disease Details">
        {sel&&<div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 overflow-hidden" style={{background:'rgba(244,63,94,.08)'}}>
              {sel.imageUrl?<img src={resolveImageUrl(sel.imageUrl)} className="w-full h-full object-cover" alt=""/>:<Bug size={32} style={{color:'var(--red)'}}/>}
            </div>
            <div><div className="font-display font-bold text-xl" style={{color:'var(--text)'}}>{sel.name}</div>
              <span className={`badge ${SEV_C[sel.severity]||'badge-gray'} mt-1`}>{sel.severity}</span>
            </div>
          </div>
          {[['Symptoms',sel.symptoms],['Treatment',sel.treatment],['Prevention',sel.prevention]].map(([k,v])=>(
            <div key={k}><div className="text-xs font-bold uppercase tracking-widest mb-1" style={{color:'var(--muted)'}}>{k}</div>
              <div className="text-sm p-3 rounded-xl" style={{background:'var(--card2)',color:'var(--text)'}}>{v||'—'}</div>
            </div>
          ))}
          <div><div className="text-xs font-bold uppercase tracking-widest mb-1" style={{color:'var(--muted)'}}>Affected Crops</div>
            <div className="flex flex-wrap gap-2">{sel.affectedCrops?.split(',').map((c:string)=><span key={c} className="badge badge-green">{c.trim()}</span>)}</div>
          </div>
          <button className="btn btn-ghost w-full" onClick={()=>openEdit(sel)}>Edit Disease</button>
        </div>}
      </Modal>
    </div>
  )
}
