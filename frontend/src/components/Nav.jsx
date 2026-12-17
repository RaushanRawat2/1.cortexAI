import { MessageSquare } from 'lucide-react'
import React from 'react'
import { useSelector } from 'react-redux'

function Nav() {
const {selectedConversation}=useSelector(state=>state.conversation)
const {messages}=useSelector(state=>state.message)
  return (
<>
    {selectedConversation &&   <div className='h-16 shrink-0 flex items-center gap-3 pl-16 pr-5 lg:px-6 border-b border-white/[0.06] bg-ink-950/40 backdrop-blur-xl'>
      <div className='flex items-center justify-center w-8 h-8 rounded-xl bg-accent-500/10 ring-1 ring-inset ring-accent-400/20'>
        <MessageSquare size={14} className="text-accent-300"/>
      </div>
      <div className='min-w-0 flex-1'>
        <div className='text-[14px] font-semibold text-slate-100 tracking-tight truncate'>
{selectedConversation?.title || "New Chat"}
        </div>
        <div className='flex items-center gap-1.5 text-[11px] text-slate-500'>
          <span className='h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]' />
          {messages?.length} Messages
        </div>
      </div>
    </div>}
  </>
  )
}

export default Nav
