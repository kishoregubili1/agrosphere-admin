import { useEffect } from 'react'
import { X } from 'lucide-react'

interface Props {
  open: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
  large?: boolean
}

export default function Modal({ open, onClose, title, children, large }: Props) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={`modal ${large ? 'modal-lg' : ''}`}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:22 }}>
          <h2 className="fd" style={{ fontSize:18, fontWeight:800, color:'var(--text)', letterSpacing:'-.2px' }}>{title}</h2>
          <button
            onClick={onClose}
            style={{ width:32, height:32, borderRadius:9, border:'1.5px solid var(--border2)', background:'var(--card2)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:'var(--text2)', flexShrink:0 }}
          ><X size={15}/></button>
        </div>
        {children}
      </div>
    </div>
  )
}
