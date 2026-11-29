import { signInWithPopup } from 'firebase/auth'
import React from 'react'
import { auth, googleProvider } from '../../utils/firebase'
import api from '../../utils/axios'
import { FcGoogle } from "react-icons/fc";
import { useDispatch, useSelector } from 'react-redux';
import { setUserdata } from '../redux/userSlice';
import SideBar from '../components/SideBar';
import ChatArea from '../components/ChatArea';
import Artifact from '../components/Artifact';
import Logo from '../components/Logo';
import { Code2, FileText, Globe, ImageIcon, MessageSquare, Presentation } from 'lucide-react';

const features = [
    { icon: MessageSquare, label: "Chat" },
    { icon: Code2, label: "Code" },
    { icon: Globe, label: "Web search" },
    { icon: FileText, label: "PDFs" },
    { icon: Presentation, label: "Slides" },
    { icon: ImageIcon, label: "Images" }
]

function Home() {
    const {userData}=useSelector(state=>state.user)
    const dispatch=useDispatch()
    const handleLogin = async (token) => {
        try {
            const { data } = await api.post("/api/auth/login", { token })
            dispatch(setUserdata(data))
        } catch (error) {
            console.log(error)
        }
    }


    const googleLogin = async () => {
        const data = await signInWithPopup(auth, googleProvider)
        const token = await data.user.getIdToken()
        console.log(token)
        await handleLogin(token)
        console.log(data)
    }
    return (
        <div className='relative isolate h-screen flex bg-ink-950 text-white overflow-hidden'>

            {/* ambient background */}
            <div className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'>
                <div className='absolute -top-48 left-1/4 h-[560px] w-[560px] rounded-full bg-indigo-600/20 blur-[130px] animate-aurora' />
                <div className='absolute top-1/3 -right-40 h-[480px] w-[480px] rounded-full bg-fuchsia-600/10 blur-[130px] animate-aurora [animation-delay:-6s]' />
                <div className='absolute -bottom-56 left-1/3 h-[460px] w-[460px] rounded-full bg-violet-700/15 blur-[130px] animate-aurora [animation-delay:-12s]' />
                <div className='absolute inset-0 bg-grid' />
            </div>

<SideBar/>
<ChatArea/>
<Artifact/>




{!userData &&   <div className='fixed inset-0 z-[60] flex items-center justify-center p-4 bg-ink-950/70 backdrop-blur-md'>
                <div className='relative w-full max-w-[400px] animate-fade-up'>
                    {/* gradient border */}
                    <div className='absolute -inset-px rounded-[28px] bg-linear-to-b from-violet-400/50 via-white/[0.06] to-white/[0.02]' />

                    <div className='relative overflow-hidden rounded-[27px] bg-ink-900/95 px-8 pt-10 pb-7 shadow-2xl shadow-black/60'>
                        <div className='pointer-events-none absolute -top-28 left-1/2 h-52 w-80 -translate-x-1/2 rounded-full bg-violet-600/30 blur-3xl' />

                        <div className='relative flex flex-col items-center text-center'>
                            <Logo size={54} />
                            <h2 className='mt-6 text-[24px] font-semibold tracking-tight text-white'>
                                Welcome to <span className='text-gradient'>CortexAI</span>
                            </h2>
                            <p className='mt-2 max-w-[290px] text-[13.5px] leading-relaxed text-slate-400'>
                                Your all-in-one AI workspace. Chat, write code, search the web and create documents in seconds.
                            </p>

                            <div className='mt-7 grid w-full grid-cols-3 gap-2'>
                                {features.map(({ icon: Icon, label }) => (
                                    <div key={label} className='flex flex-col items-center gap-1.5 rounded-xl border border-white/[0.06] bg-white/[0.025] py-3'>
                                        <Icon size={15} className='text-violet-300' />
                                        <span className='text-[11px] font-medium text-slate-400'>{label}</span>
                                    </div>
                                ))}
                            </div>

                            <button className='mt-7 w-full flex items-center justify-center gap-3 py-3 rounded-xl text-[14px] font-semibold text-slate-900 bg-white hover:bg-slate-100 shadow-[0_10px_30px_-10px_rgba(255,255,255,0.4)] active:scale-[0.99] transition-all duration-150 cursor-pointer' onClick={googleLogin}>
                                <FcGoogle size={18} />
                                Continue with Google
                            </button>

                            <p className='mt-5 text-[11px] text-slate-600'>100 free credits when you sign up · No card required</p>
                        </div>
                    </div>
                </div>
            </div>}
          
        </div>
    )
}

export default Home
