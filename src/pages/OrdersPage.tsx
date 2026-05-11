import {useEffect,useState} from 'react'
import {adminApi} from '@/services/api'
import {Eye} from 'lucide-react'
import Modal from '@/components/common/Modal'
const SC:any={PENDING:'badge-amber',ACCEPTED:'badge-sky',SHIPPED:'badge-violet',DELIVERED:'badge-green',CANCELLED:'badge-red'}
export default function OrdersPage(){
  const [orders,setOrders]=useState<any[]>([])
  const [loading,setLoading]=useState(true)
  const [sel,setSel]=useState<any>(null)
  useEffect(()=>{adminApi.getAllOrders().then(r=>setOrders(r.data.data||[])).catch(()=>setOrders([
    {id:1,orderNumber:'AGR-001',status:'DELIVERED',totalAmount:840,createdAt:'2026-02-28',consumer:{name:'Srinivas K'},farmerTenant:{name:"Venkat's Farm"},items:[{product:{name:'Coconut'},quantity:24}]},
    {id:2,orderNumber:'AGR-002',status:'PENDING',totalAmount:1260,createdAt:'2026-03-01',consumer:{name:'Priya R'},farmerTenant:{name:"Raju's Farm"},items:[{product:{name:'Tomato'},quantity:30}]},
  ])).finally(()=>setLoading(false))},[])
  return(
    <div className="space-y-5 fade-in">
      <div><h1 className="page-title">All Orders</h1><p className="page-sub">Platform-wide order management</p></div>
      <div className="card" style={{padding:0,overflow:'hidden'}}>
        <table><thead><tr><th>Order #</th><th>Consumer</th><th>Farmer</th><th>Amount</th><th>Status</th><th>Date</th><th></th></tr></thead>
          <tbody>{loading?<tr><td colSpan={7} className="text-center py-14" style={{color:'var(--muted)'}}>Loading...</td></tr>
          :orders.map(o=>(
            <tr key={o.id}>
              <td><span className="font-mono text-xs font-bold" style={{color:'var(--accent2)'}}>{o.orderNumber}</span></td>
              <td style={{color:'var(--text)'}}>{o.consumer?.name||'—'}</td>
              <td style={{color:'var(--text2)'}}>{o.farmerTenant?.name||'—'}</td>
              <td><span className="font-display font-bold" style={{color:'var(--text)'}}>₹{o.totalAmount?.toLocaleString('en-IN')}</span></td>
              <td><span className={`badge ${SC[o.status]||'badge-gray'}`}>{o.status}</span></td>
              <td><span className="text-xs" style={{color:'var(--muted)'}}>{o.createdAt?.split('T')[0]||o.createdAt}</span></td>
              <td><button className="btn btn-ghost btn-icon btn-sm" onClick={()=>setSel(o)}><Eye size={13}/></button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <Modal open={!!sel} onClose={()=>setSel(null)} title={`Order ${sel?.orderNumber||''}`}>
        {sel&&<div className="space-y-3">
          <div className="flex justify-between"><span className={`badge ${SC[sel.status]||'badge-gray'}`}>{sel.status}</span><span className="font-display font-bold text-lg" style={{color:'var(--text)'}}>₹{sel.totalAmount?.toLocaleString('en-IN')}</span></div>
          {[['Consumer',sel.consumer?.name||'—'],['Farmer Farm',sel.farmerTenant?.name||'—'],['Date',sel.createdAt?.split('T')[0]||sel.createdAt]].map(([k,v])=>(
            <div key={k} className="detail-row"><span className="detail-key">{k}</span><span className="detail-val">{v}</span></div>
          ))}
          <div className="text-xs font-bold uppercase tracking-widest mb-2 mt-2" style={{color:'var(--muted)'}}>Items</div>
          {sel.items?.map((item:any,i:number)=>(
            <div key={i} className="flex justify-between text-sm p-2 rounded-lg" style={{background:'var(--card2)'}}>
              <span style={{color:'var(--text)'}}>{item.product?.name||'—'}</span>
              <span style={{color:'var(--muted)'}}>× {item.quantity}</span>
            </div>
          ))}
        </div>}
      </Modal>
    </div>
  )
}
