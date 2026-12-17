import React from 'react'
import { Sparkles } from 'lucide-react'

function Logo({ size = 32, className = "" }) {
  return (
    <div
      className={`relative flex items-center justify-center shrink-0 rounded-[30%] bg-brand shadow-[0_6px_24px_-6px_rgba(13,148,136,0.75)] ${className}`}
      style={{ width: size, height: size }}
    >
      <div className='absolute inset-0 rounded-[30%] bg-linear-to-b from-white/30 to-transparent opacity-60' />
      <Sparkles size={Math.round(size * 0.5)} strokeWidth={2.2} className="relative text-white" />
    </div>
  )
}

export default Logo
