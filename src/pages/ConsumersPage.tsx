import {useEffect,useState} from 'react'
import {adminApi} from '@/services/api'
import toast from 'react-hot-toast'
export default function ConsumersPage(){
  const [consumers,setConsumers]=useState<any[]>([])
  const [loading,setLoading]=useState(true)
  useEffect(()=>{adminApi.getConsumers().then(r=>setConsumers(r.data.data||[])).catch(()=>setConsumers([
    {id:10,name:'Srinivas Kumar',email:'srinivas@gmail.com',phoneNumber:'9876543220',isActive:true},
    {id:11,name:'Priya Sharma',email:'priya@gmail.com',phoneNumber:'9876543221',isActive:true},
  ])).finally(()=>setLoading(false))},[])
  const toggle=async(c:any)=>{try{await adminApi.toggleConsumer(c.id);toast.success(c.isActive?'Deactivated':'Activated');setConsumers(cs=>cs.map(x=>x.id===c.id?{...x,isActive:!x.isActive}:x))}catch{toast.error('Failed')}}
  return(
    <div className="space-y-5 fade-in">
      <div><h1 className="page-title">Consumers</h1><p className="page-sub">{consumers.length} registered consumers</p></div>
      <div className="card" style={{padding:0,overflow:'hidden'}}>
        <table><thead><tr><th>Consumer</th><th>Phone</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>{loading?<tr><td colSpan={4} className="text-center py-14" style={{color:'var(--muted)'}}>Loading...</td></tr>
          :consumers.map(c=>(
            <tr key={c.id}>
              <td><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{background:'var(--grad)'}}>{c.name?.charAt(0)}</div><div><div className="font-semibold text-sm" style={{color:'var(--text)'}}>{c.name}</div><div className="text-xs" style={{color:'var(--muted)'}}>{c.email}</div></div></div></td>
              <td><span className="font-mono text-xs" style={{color:'var(--text2)'}}>{c.phoneNumber||'—'}</span></td>
              <td><span className={`badge ${c.isActive?'badge-green':'badge-red'}`}>{c.isActive?'Active':'Inactive'}</span></td>
              <td><button className={`btn btn-sm ${c.isActive?'btn-danger':'btn-success'}`} onClick={()=>toggle(c)}>{c.isActive?'Deactivate':'Activate'}</button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  )
}
