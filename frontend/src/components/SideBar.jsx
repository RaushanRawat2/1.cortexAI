import React from 'react'
import { ChevronRight, Coins, Crown, LogOut, Menu, MessageSquare, PanelLeftIcon, PanelRight, Plus, User, X } from "lucide-react"
import { useState } from 'react'
import { useEffect } from 'react'
import { getConversations } from '../features/getConversations'
import { useDispatch, useSelector } from 'react-redux'
import { addConversation, setConversations, setSelectedConversation } from '../redux/conversationSlice'

import { createConversation } from '../features/createConversation'
import logOut from '../features/logOut'
import { setUserdata } from '../redux/userSlice'
import BillingDrawer from './BillingDrawer'
import Logo from './Logo'
function SideBar() {
    const [collapsed, setCollapsed] = useState(false)
    const dispatch = useDispatch()
    const [imageError, setImageError] = useState(false)
    const { conversations, selectedConversation } = useSelector(state => state.conversation)
    const { userData } = useSelector(state => state.user)
    const [showBilling,setShowBilling]=useState(false)
    const [mobileOpen,setMobileOpen]=useState(false)
    useEffect(() => {
        const getConv = async () => {
            const data = await getConversations()
            dispatch(setConversations(data))
        }
        getConv()
    }, [userData?._id])

    const handleCreateConversation = async () => {
        const data = await createConversation()
        dispatch(addConversation(data))
    }

    const avatar = (userData?.avatar && !imageError)
        ?
        <img
            className='w-9 h-9 rounded-xl object-cover ring-2 ring-violet-500/30'
            src={userData?.avatar}
            alt={"image"}
            onError={() => setImageError(true)} />
        :
        <div className='w-9 h-9 rounded-xl bg-white/[0.06] ring-1 ring-white/[0.08] flex items-center justify-center'>
            <User size={15} className="text-slate-400" />
        </div>



    if (collapsed) {
        return (
            <div className='hidden lg:flex flex-col items-center w-[64px] h-screen bg-ink-900/80 backdrop-blur-xl border-r border-white/[0.06] py-4 gap-2 shrink-0'>
                <Logo size={30} className='mb-2' />

                <button className='icon-btn w-9 h-9' title='Expand sidebar'
                    onClick={() => setCollapsed(false)}
                >
                    <PanelRight size={17} />
                </button>

                <button
                    className='flex items-center justify-center w-9 h-9 rounded-xl bg-brand text-white shadow-[0_6px_18px_-6px_rgba(139,92,246,0.9)] hover:brightness-110 transition-all duration-150 cursor-pointer'
                    title='New chat'
                    onClick={()=>dispatch(setSelectedConversation(null))}
                >
                    <Plus size={17} />
                </button>

                <div className='flex-1 w-full flex flex-col items-center gap-1 overflow-y-auto pt-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
                    {conversations.map((conv, i) => {
                        const isActive = selectedConversation?._id == conv?._id
                        return (
                            <button
                                key={conv?._id || i}
                                title={conv?.title || "New Chat"}
                                onClick={() => dispatch(setSelectedConversation(conv))}
                                className={`flex items-center justify-center shrink-0 w-9 h-9 rounded-xl cursor-pointer transition-all duration-150
                ${isActive ? "bg-violet-500/20 text-violet-300 ring-1 ring-inset ring-violet-400/30"
                                        : "text-slate-500 hover:bg-white/[0.05] hover:text-slate-300"}`}>
                                <MessageSquare size={14} />
                            </button>
                        )
                    })}

                </div>

                <div className='relative shrink-0'>
                    {avatar}
                </div>

            </div>
        )
    }


    return (
        <>
         
       <button className='lg:hidden fixed top-3.5 left-3 z-50 icon-btn w-9 h-9 bg-ink-900/80 backdrop-blur-xl border border-white/[0.08] text-slate-300' onClick={()=>setMobileOpen(true)}>
            <Menu size={16}/>
         </button>

         {mobileOpen && <div onClick={()=>setMobileOpen(false)} className='lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm'/>}
  


        <div className={` fixed lg:static inset-y-0 left-0 z-50
        w-[280px] h-screen shrink-0
        bg-ink-900/80 backdrop-blur-xl border-r border-white/[0.06]
        transition-transform duration-300
        ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
`}
      >

            <div className='flex flex-col h-full'>
                <div className='flex items-center gap-2.5 px-4 h-16 shrink-0'>
                    <Logo size={30} />
                    <div className='flex-1 min-w-0'>
                        <div className='text-[15px] font-semibold text-white tracking-tight leading-none'>CortexAI</div>
                        <div className='mt-1 text-[10.5px] text-slate-500 leading-none'>AI workspace</div>
                    </div>
                    <button className='hidden lg:inline-flex icon-btn' title='Collapse sidebar'
                        onClick={() => setCollapsed(true)}
                    >
                        <PanelLeftIcon size={17} />
                    </button>

                    <button  onClick={() => setMobileOpen(false)}
          className="lg:hidden icon-btn"
>
                        <X size={17}/>
                    </button>
                </div>

                <div className='px-3 pt-1 pb-2'>
                    <button className='group relative w-full flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-brand py-2.5 text-[13.5px] font-semibold text-white shadow-[0_8px_24px_-10px_rgba(139,92,246,0.9)] hover:shadow-[0_10px_30px_-8px_rgba(139,92,246,1)] hover:brightness-110 active:scale-[0.99] transition-all duration-200 cursor-pointer'
                        onClick={()=>dispatch(setSelectedConversation(null))}
                    >
                        <span className='absolute inset-0 bg-linear-to-b from-white/20 to-transparent opacity-60' />
                        <Plus size={16} className='relative transition-transform duration-300 group-hover:rotate-90' />
                        <span className='relative'>New Chat</span>
                    </button>
                </div>

                {conversations.length == 0
                    ?
                    <div className='px-5 pt-4 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-600'>
                        No Recent Conversations
                    </div>
                    :
                    (
                        <div className='px-5 pt-4 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-600'>
                            Recents
                        </div>
                    )}


                <div className='flex-1 overflow-y-auto px-2.5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
                    {conversations?.map((conv, i) => {
                        const isActive = selectedConversation?._id == conv?._id
                        return (
                            <div
                                key={conv?._id || i}
                                onClick={() => dispatch(setSelectedConversation(conv))}
                                className={`group relative flex items-center gap-2.5 cursor-pointer mb-0.5 px-2.5 py-2 rounded-xl transition-all duration-150
                ${isActive ? "bg-linear-to-r from-violet-500/[0.16] to-indigo-500/[0.04] ring-1 ring-inset ring-violet-400/20"
                                        : "hover:bg-white/[0.04]"}`}>
                                {isActive && <span className='absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full bg-linear-to-b from-violet-400 to-indigo-500' />}
                                <div className={`flex items-center justify-center shrink-0 w-7 h-7 rounded-lg transition-colors duration-150
                ${isActive ? "bg-violet-500/20 text-violet-300" : "bg-white/[0.04] text-slate-500 group-hover:text-slate-300"}`}>
                                    <MessageSquare size={13} />
                                </div>
                                <span className={`text-[13px] truncate ${isActive ? "text-white font-medium" : "text-slate-400 group-hover:text-slate-200"}`}>
                                    {conv?.title || "New Chat"}
                                </span>

                            </div>
                        )
                    })}

                </div>

                <div className='p-3 shrink-0'>
                    {userData ? (
                        <div className='glass rounded-2xl p-3'>
                            <div className='flex items-center gap-2.5'>
                                <div className='relative shrink-0'>
                                    {avatar}
                                    <span className='absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-ink-900' />
                                </div>
                                <div className='flex-1 min-w-0'>
                                    <p className='text-[13px] font-semibold text-slate-100 truncate'>{userData?.name || "user"}</p>
                                    <p className='mt-0.5 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-violet-300'>
                                        <Crown size={10} />
                                        {`${userData?.plan}` || "free plan"}
                                    </p>
                                </div>
                                <button className='icon-btn hover:text-rose-400!' title='Log out'
                                    onClick={() => {
                                        logOut();
                                        dispatch(setUserdata(null))
                                    }}
                                >
                                    <LogOut size={15} />
                                </button>
                            </div>

                            <button
                                onClick={()=>setShowBilling(true)}
                                className='group mt-3 w-full text-left cursor-pointer'>
                                <div className='flex items-center justify-between text-[11px]'>
                                    <span className='flex items-center gap-1.5 text-slate-400'>
                                        <Coins size={12} className='text-amber-400' />
                                        Credits
                                    </span>
                                    <span className='font-medium text-slate-200 tabular-nums'>
                                        {userData?.credits ?? 0}
                                        <span className='text-slate-600'> / {userData?.totalCredits ?? 100}</span>
                                    </span>
                                </div>
                                <div className='mt-1.5 h-1.5 rounded-full bg-white/[0.06] overflow-hidden'>
                                    <div className='h-full rounded-full bg-brand transition-all duration-500'
                                        style={{ width: `${Math.min(100, ((userData?.credits || 0) / (userData?.totalCredits || 1)) * 100)}%` }} />
                                </div>
                                <div className='mt-2 flex items-center gap-1 text-[11px] font-medium text-violet-300/80 group-hover:text-violet-200 transition-colors'>
                                    Upgrade plan
                                    <ChevronRight size={12} className='transition-transform group-hover:translate-x-0.5' />
                                </div>
                            </button>
                        </div>)
                        :
                        <button className='w-full flex items-center justify-center gap-2 text-sm font-medium text-slate-200 glass rounded-xl py-[11px] cursor-pointer hover:bg-white/[0.08] transition-colors duration-150'>
                            Login
                        </button>}
                </div>
            </div>

        </div>

        
           <BillingDrawer
           open={showBilling}
           onClose={()=>setShowBilling(false)}
           />

        </>
    )




}

export default SideBar
