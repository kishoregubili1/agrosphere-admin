import {useEffect,useState} from 'react'
import {adminApi} from '@/services/api'
import {resolveImageUrl} from '@/components/common/ImageUpload'
import toast from 'react-hot-toast'
export default function MarketplacePage(){
  const [products,setProducts]=useState<any[]>([])
  const [loading,setLoading]=useState(true)
  useEffect(()=>{adminApi.getAllProducts().then(r=>setProducts(r.data.data||[])).catch(()=>setProducts([
    {id:1,name:'Fresh Coconut',price:35,unit:'piece',stockQuantity:200,category:'Fruit',imageUrl:'',tenant:{name:"Venkat's Farm"},isActive:true},
    {id:2,name:'Guntur Chilli',price:180,unit:'kg',stockQuantity:50,category:'Spice',imageUrl:'',tenant:{name:"Suresh's Farm"},isActive:true},
  ])).finally(()=>setLoading(false))},[])
  const toggle=async(p:any)=>{try{await adminApi.toggleProduct(p.id);toast.success(p.isActive?'Hidden':'Shown');setProducts(ps=>ps.map(x=>x.id===p.id?{...x,isActive:!x.isActive}:x))}catch{toast.error('Failed')}}
  return(
    <div className="space-y-5 fade-in">
      <div><h1 className="page-title">Marketplace Products</h1><p className="page-sub">All products across platform</p></div>
      <div className="card" style={{padding:0,overflow:'hidden'}}>
        <table><thead><tr><th>Product</th><th>Farmer</th><th>Price</th><th>Stock</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>{loading?<tr><td colSpan={6} className="text-center py-14" style={{color:'var(--muted)'}}>Loading...</td></tr>
          :products.map(p=>(
            <tr key={p.id}>
              <td><div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center text-sm" style={{background:'var(--card2)'}}>
                  {p.imageUrl?<img src={resolveImageUrl(p.imageUrl)} className="w-full h-full object-cover" alt=""/>:'📦'}
                </div>
                <span className="font-semibold" style={{color:'var(--text)'}}>{p.name}</span>
              </div></td>
              <td style={{color:'var(--text2)'}}>{p.tenant?.name||'—'}</td>
              <td><span className="font-display font-bold" style={{color:'var(--accent2)'}}>₹{p.price}/{p.unit}</span></td>
              <td style={{color:p.stockQuantity>50?'var(--green)':'var(--amber)'}}>{p.stockQuantity}</td>
              <td><span className={`badge ${p.isActive?'badge-green':'badge-gray'}`}>{p.isActive?'Active':'Hidden'}</span></td>
              <td><button className={`btn btn-sm ${p.isActive?'btn-danger':'btn-success'}`} onClick={()=>toggle(p)}>{p.isActive?'Hide':'Show'}</button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </div>
  )
}
