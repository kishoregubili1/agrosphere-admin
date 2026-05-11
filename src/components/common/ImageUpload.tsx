import { useRef, useState } from 'react'
import { ImageIcon, Upload } from 'lucide-react'

const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:8080/api') as string

// ── resolveImageUrl — fixes localhost URLs for any device on the network
export function resolveImageUrl(url: string | undefined | null): string {
  if (!url) return ''
  const apiOrigin = BASE.replace(/\/api$/, '')
  // Stored as localhost → swap to real host from VITE_API_URL
  if (url.includes('localhost') || url.includes('127.0.0.1')) {
    try {
      const parsed = new URL(url)
      return apiOrigin + parsed.pathname
    } catch {
      return url.replace(/https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/, apiOrigin)
    }
  }
  if (url.startsWith('http://') || url.startsWith('https://')) return url
  return `${apiOrigin}${url.startsWith('/') ? '' : '/'}${url}`
}

interface Props { value?:string; onChange:(url:string)=>void; folder?:string; label?:string; compact?:boolean }
export default function ImageUpload({ value, onChange, folder='general', label, compact }: Props) {
  const ref = useRef<HTMLInputElement>(null)
  const [loading, setLoading] = useState(false)
  const token = JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>k.includes('-auth'))||'{}') || '{}')?.state?.user?.token

  const handle = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setLoading(true)
    try {
      const form = new FormData()
      form.append('file', file)
      form.append('folder', folder)
      const res = await fetch(`${BASE}/upload`, {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: form
      })
      const data = await res.json()
      onChange(resolveImageUrl(data.data?.imageUrl || ''))
    } catch { alert('Upload failed. Check backend.') }
    finally { setLoading(false) }
  }

  const resolvedSrc = resolveImageUrl(value)

  return (
    <div>
      {label && <label className="lbl">{label}</label>}
      <div className="upload-zone" onClick={() => ref.current?.click()}>
        {resolvedSrc
          ? <div className="flex flex-col items-center gap-2">
              <img src={resolvedSrc} alt="preview" className="w-20 h-20 rounded-xl object-cover"
                onError={e => { (e.target as HTMLImageElement).style.display='none' }}/>
              <span className="text-xs" style={{ color:'var(--muted)' }}>Click to change</span>
            </div>
          : <div className="flex flex-col items-center gap-2" style={{ color:'var(--muted)' }}>
              {compact ? <Upload size={20}/> : <ImageIcon size={28}/>}
              <span className="text-xs font-medium">{loading ? 'Uploading...' : 'Click to upload image'}</span>
              {!compact && <span className="text-xs">JPG, PNG, WebP • Max 10MB</span>}
            </div>
        }
        {loading && <div className="text-xs mt-2 text-center" style={{ color:'var(--accent2)' }}>⏳ Uploading...</div>}
      </div>
      <input ref={ref} type="file" accept="image/*" className="hidden" onChange={handle}/>
    </div>
  )
}
