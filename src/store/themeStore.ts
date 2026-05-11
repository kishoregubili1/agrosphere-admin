import { create } from 'zustand'
import { persist } from 'zustand/middleware'
type T='dark'|'light'
export const useThemeStore = create<{theme:T;toggleTheme:()=>void}>()(persist(set=>({theme:'dark' as T,toggleTheme:()=>set(s=>({theme:s.theme==='dark'?'light':'dark'}))}),{name:'agrosphere-admin-theme'}))
