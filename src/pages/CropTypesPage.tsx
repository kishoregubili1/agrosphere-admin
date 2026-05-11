import {useEffect,useState} from 'react'
import { resolveImageUrl } from '@/components/common/ImageUpload'
import {adminApi} from '@/services/api'
import {Plus,Pencil,Trash2,Eye} from 'lucide-react'
import toast from 'react-hot-toast'
import Modal from '@/components/common/Modal'
import ImageUpload from '@/components/common/ImageUpload'

const EF={name:'',category:'',seasonType:'',avgDurationDays:'',iconEmoji:'🌱',imageUrl:'',description:''}

export default function CropTypesPage(){
  const [items,setItems]=useState<any[]>([])
  const [loading,setLoading]=useState(true)
  const [modal,setModal]=useState<'form'|'detail'|null>(null)
  const [sel,setSel]=useState<any>(null)
  const [form,setForm]=useState<any>(EF)
  const [saving,setSaving]=useState(false)

  const load=()=>{adminApi.getCropTypes().then(r=>setItems(r.data.data||[])).catch(()=>setItems([
    {id:1,name:'Coconut',category:'Fruit',seasonType:'Perennial',avgDurationDays:365,iconEmoji:'🥥',imageUrl:'',isActive:true,description:'Tropical palm tree'},
    {id:2,name:'Paddy',category:'Grain',seasonType:'Kharif',avgDurationDays:120,iconEmoji:'🌾',imageUrl:'',isActive:true,description:'Staple grain crop'},
    {id:3,name:'Tomato',category:'Vegetable',seasonType:'Rabi',avgDurationDays:90,iconEmoji:'🍅',imageUrl:'',isActive:true,description:''},
    {id:4,name:'Chilli',category:'Spice',seasonType:'Kharif',avgDurationDays:150,iconEmoji:'🌶️',imageUrl:'',isActive:true,description:''},
  ])).finally(()=>setLoading(false))}
  useEffect(()=>{load()},[])

  const openCreate=()=>{setSel(null);setForm(EF);setModal('form')}
  const openEdit=(c:any)=>{setSel(c);setForm({name:c.name,category:c.category||'',seasonType:c.seasonType||'',avgDurationDays:c.avgDurationDays||'',iconEmoji:c.iconEmoji||'🌱',imageUrl:c.imageUrl||'',description:c.description||''});setModal('form')}
  const openDetail=(c:any)=>{setSel(c);setModal('detail')}

  const save=async()=>{
    if(!form.name.trim()){toast.error('Name required');return}
    setSaving(true)
    try{
      const payload={...form,avgDurationDays:Number(form.avgDurationDays)||null}
      if(sel) await adminApi.updateCropType(sel.id,payload)
      else await adminApi.createCropType(payload)
      toast.success(sel?'Updated!':'Crop type created!');setModal(null);load()
    }catch(e:any){toast.error(e?.response?.data?.message||'Failed')}
    finally{setSaving(false)}
  }
  const del=async(id:number)=>{if(!confirm('Delete?'))return;try{await adminApi.deleteCropType(id);toast.success('Deleted');load()}catch{toast.error('Failed')}}

  const CAT_COLOR:any={Fruit:'badge-green',Grain:'badge-amber',Vegetable:'badge-sky',Spice:'badge-rose',Other:'badge-gray'}

  return(
    <div className="space-y-5 fade-in">
      <div className="flex items-center justify-between">
        <div><h1 className="page-title">Crop Types</h1><p className="page-sub">Master crop catalog · {items.length} types</p></div>
        <button className="btn btn-primary btn-sm" onClick={openCreate}><Plus size={13}/>Add Crop Type</button>
      </div>

      {loading?<div className="text-center py-20" style={{color:'var(--muted)'}}>Loading...</div>
      :<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {items.map(c=>(
          <div key={c.id} className="card card-hover cursor-pointer" onClick={()=>openDetail(c)}>
            <div className="flex items-start justify-between mb-3">
              <div className="img-thumb">
                {c.imageUrl?<img src={resolveImageUrl(c.imageUrl)} alt={c.name} className="w-full h-full object-cover rounded-xl"/>:<span className="text-2xl">{c.iconEmoji||'🌱'}</span>}
              </div>
              <span className={`badge ${CAT_COLOR[c.category]||'badge-gray'}`}>{c.category||'—'}</span>
            </div>
            <div className="font-display font-bold text-base mb-0.5" style={{color:'var(--text)'}}>{c.name}</div>
            <div className="text-xs mb-3" style={{color:'var(--muted)'}}>{c.seasonType||'—'} season</div>
            <div className="flex items-center justify-between">
              <span className="badge badge-violet">{c.avgDurationDays||'—'} days</span>
              <div className="flex gap-1" onClick={e=>e.stopPropagation()}>
                <button className="btn btn-ghost btn-icon btn-sm" onClick={()=>openEdit(c)}><Pencil size={12}/></button>
                <button className="btn btn-danger btn-icon btn-sm" onClick={()=>del(c.id)}><Trash2 size={12}/></button>
              </div>
            </div>
          </div>
        ))}
      </div>}

      {/* Create/Edit Modal */}
      <Modal open={modal==='form'} onClose={()=>setModal(null)} title={sel?'Edit Crop Type':'New Crop Type'}>
        <div className="space-y-3">
          <ImageUpload value={form.imageUrl} onChange={url=>setForm({...form,imageUrl:url})} folder="crop-types" label="Crop Image (optional)"/>
          <div className="grid grid-cols-2 gap-3">
            {[['Name','name'],['Icon Emoji','iconEmoji'],['Category','category'],['Season Type','seasonType']].map(([l,k])=>(
              <div key={k}><label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{color:'var(--muted)'}}>{l}</label>
              <input className="input" value={form[k]||''} onChange={e=>setForm({...form,[k]:e.target.value})}/></div>
            ))}
          </div>
          <div><label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{color:'var(--muted)'}}>Avg Duration (days)</label>
            <input type="number" className="input" value={form.avgDurationDays||''} onChange={e=>setForm({...form,avgDurationDays:e.target.value})}/></div>
          <div><label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{color:'var(--muted)'}}>Description</label>
            <textarea className="input" value={form.description||''} onChange={e=>setForm({...form,description:e.target.value})}/></div>
          <div className="flex gap-2 pt-1">
            <button className="btn btn-primary flex-1" onClick={save} disabled={saving}>{saving?'Saving...':sel?'Update':'Create'}</button>
            <button className="btn btn-ghost flex-1" onClick={()=>setModal(null)}>Cancel</button>
          </div>
        </div>
      </Modal>

      {/* Detail Modal */}
      <Modal open={modal==='detail'&&!!sel} onClose={()=>setModal(null)} title="Crop Type Details">
        {sel&&<div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 overflow-hidden" style={{background:'var(--card2)'}}>
              {sel.imageUrl?<img src={resolveImageUrl(sel.imageUrl)} className="w-full h-full object-cover" alt=""/>:<span className="text-4xl">{sel.iconEmoji||'🌱'}</span>}
            </div>
            <div><div className="font-display font-bold text-xl" style={{color:'var(--text)'}}>{sel.name}</div>
              <div className="text-sm mt-1" style={{color:'var(--muted)'}}>{sel.description||'No description'}</div>
            </div>
          </div>
          {[['Category',sel.category||'—'],['Season Type',sel.seasonType||'—'],['Duration',sel.avgDurationDays?`${sel.avgDurationDays} days`:'—'],['Status',sel.isActive?'Active':'Inactive']].map(([k,v])=>(
            <div key={k} className="detail-row"><span className="detail-key">{k}</span><span className="detail-val">{v}</span></div>
          ))}
          <button className="btn btn-ghost w-full" onClick={()=>openEdit(sel)}>Edit This Crop Type</button>
        </div>}
      </Modal>
    </div>
  )
}
