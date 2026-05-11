import { create } from 'zustand'
import { persist } from 'zustand/middleware'
interface User { token:string; userId:number; name:string; email:string; role:string }
interface S { user:User|null; login:(u:User)=>void; logout:()=>void }
export const useAuthStore = create<S>()(persist(set=>({user:null,login:u=>set({user:u}),logout:()=>set({user:null})}),{name:'agrosphere-admin-auth'}))
