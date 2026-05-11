import axios from 'axios'
import { useAuthStore } from '@/store/authStore'
export const BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'
const api = axios.create({ baseURL: BASE })
api.interceptors.request.use(c => { const t=useAuthStore.getState().user?.token; if(t) c.headers.Authorization=`Bearer ${t}`; return c })
api.interceptors.response.use(r=>r, e=>{ if(e.response?.status===401) useAuthStore.getState().logout(); return Promise.reject(e) })
export const authApi = { login:(d:any)=>api.post('/auth/login',d) }
export const adminApi = {
  getStats:()=>api.get('/admin/stats'),
  getFarmers:()=>api.get('/admin/farmers'), getFarmer:(id:number)=>api.get(`/admin/farmers/${id}`),
  createFarmer:(d:any)=>api.post('/admin/farmers',d), updateFarmer:(id:number,d:any)=>api.put(`/admin/farmers/${id}`,d),
  deleteFarmer:(id:number)=>api.delete(`/admin/farmers/${id}`), toggleFarmer:(id:number)=>api.patch(`/admin/farmers/${id}/toggle`),
  resetPassword:(id:number,p:string)=>api.patch(`/admin/farmers/${id}/reset-password`,{newPassword:p}),
  getConsumers:()=>api.get('/admin/consumers'), toggleConsumer:(id:number)=>api.patch(`/admin/consumers/${id}/toggle`),
  getCropTypes:()=>api.get('/admin/crop-types'), createCropType:(d:any)=>api.post('/admin/crop-types',d),
  updateCropType:(id:number,d:any)=>api.put(`/admin/crop-types/${id}`,d), deleteCropType:(id:number)=>api.delete(`/admin/crop-types/${id}`),
  getDiseases:()=>api.get('/admin/diseases'), createDisease:(d:any)=>api.post('/admin/diseases',d),
  updateDisease:(id:number,d:any)=>api.put(`/admin/diseases/${id}`,d), deleteDisease:(id:number)=>api.delete(`/admin/diseases/${id}`),
  getAllOrders:()=>api.get('/admin/orders'), getAllProducts:()=>api.get('/admin/products'), toggleProduct:(id:number)=>api.patch(`/admin/products/${id}/toggle`),
}
export default api
