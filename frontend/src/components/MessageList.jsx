import React, { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import MessageBubble from './MessageBubble'
import LoadingAnimation from './LoadingAnimation'
import Logo from './Logo'
import { Code2, Database, LayoutDashboard } from 'lucide-react'

const suggestions = [
  { text: "Write a Netflix clone", desc: "Full website with HTML, CSS & JS", icon: Code2 },
  { text: "Explain Redis", desc: "Data types, caching & use cases", icon: Database },
  { text: "Build a dashboard", desc: "Clean analytics UI with charts", icon: LayoutDashboard }
]

function MessageList() {
    const {selectedConversation}=useSelector(state=>state.conversation)
    const {messages,isLoading}=useSelector(state=>state.message)
    const bottemRef=useRef(null)
   
   useEffect(()=>{
       requestAnimationFrame(()=>{
        bottemRef?.current?.scrollIntoView({
          behavior:"smooth",
          block:"end"
        })
       })
   },[messages?.length,isLoading])


  return (
    <div className='flex-1 overflow-y-auto px-4 md:px-6 py-6'>
      
      {messages.length==0 || !selectedConversation ?(
        <div className="min-h-full flex flex-col items-center justify-center text-center py-10 animate-fade-up">
           <div className='relative'>
               <div className='absolute -inset-6 rounded-full bg-violet-600/30 blur-2xl' />
               <Logo size={64} className='relative' />
           </div>
           <h1 className='mt-8 text-[30px] md:text-[40px] font-semibold tracking-tight text-white leading-tight'>
               How can I <span className='text-gradient'>help you</span> today?
           </h1>
           <p className='mt-3 text-[14px] text-slate-400 max-w-[440px] leading-relaxed'>
               Ask me anything — code, ideas, explanations or research. I can also create PDFs, slides and images.
           </p>
           <div className='mt-10 grid w-full max-w-2xl grid-cols-1 sm:grid-cols-3 gap-3'>
            {suggestions.map(({ text, desc, icon: Icon })=>(
              <button key={text} className='group glass text-left rounded-2xl p-4 hover:bg-white/[0.06] hover:border-violet-400/25 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer'>
                <div className='flex items-center justify-center w-8 h-8 rounded-lg bg-violet-500/10 text-violet-300 ring-1 ring-inset ring-violet-400/20 group-hover:bg-violet-500/20 transition-colors'>
                  <Icon size={15} />
                </div>
                <div className='mt-3 text-[13px] font-medium text-slate-200'>{text}</div>
                <div className='mt-0.5 text-[12px] text-slate-500'>{desc}</div>
              </button>
            ))}
           </div>
        </div>
      ):
      <div className='max-w-3xl mx-auto space-y-7'>

        {messages?.map((msg,i)=>(
            <div key={i} className='animate-fade-up'>
               <MessageBubble role={msg?.role} content={msg?.content} images={msg.images || []} /> 
            </div>
        ))}

        {isLoading && <LoadingAnimation/>}

        
      </div>
      }
      <div ref={bottemRef}/>
    </div>
  )
}

export default MessageList
