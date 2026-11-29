import React from 'react'
import { AnimatePresence, motion } from "motion/react"
import { Check, Coins, Crown, ShieldCheck, Sparkles, X } from 'lucide-react'
import { useSelector } from 'react-redux'
import { createOrder } from '../features/createOrder'
import { verifyPayment } from '../features/verifyPayment'
function BillingDrawer({ open, onClose }) {

    const { userData } = useSelector(state => state.user)

    const handleUpgrade = async (plan) => {
        try {
            const data = await createOrder(plan)
            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                amount: data?.order?.amount,
                currency: data?.order?.currency,
                name: "CortexAI",
                description: `${data?.plan?.name} Plan`,
                order_id: data?.order?.id,
                handler: async (response) => {
                    try {
                        const data = await verifyPayment(response)
                        console.log(data)
                    } catch (error) {
                        console.log(error)
                    }
                },
                theme: {
                    color: "#4F46E5"
                }
            }

            const razorpay = new window.Razorpay(options)
            razorpay.open()
        } catch (error) {
            console.log(error)
        }
    }
    return (
        <AnimatePresence>
            {open && <> <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: .6 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="fixed inset-0 bg-black z-40"
            />
                <motion.div
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    transition={{ duration: .25 }}
                    className="fixed right-0 top-0 z-50 h-screen w-[400px] max-w-[92vw] bg-ink-900/95 backdrop-blur-xl border-l border-white/[0.08] shadow-2xl shadow-black/60 flex flex-col overflow-hidden"

                >
                    <div className='pointer-events-none absolute -top-32 right-0 h-64 w-72 rounded-full bg-violet-600/20 blur-3xl' />

                    <div className='relative flex items-center justify-between px-5 h-16 border-b border-white/[0.06] shrink-0'>
                        <div className='flex items-center gap-3'>
                            <div className='flex items-center justify-center w-9 h-9 rounded-xl bg-amber-400/10 ring-1 ring-inset ring-amber-300/20'>
                                <Crown size={16} className='text-amber-300' />
                            </div>
                            <div>
                                <div className='text-white text-[15px] font-semibold leading-tight'>
                                    Billing
                                </div>
                                <div className='text-slate-500 text-[12px]'>
                                    Plans & Credits
                                </div>
                            </div>
                        </div>
                        <button onClick={onClose} className="icon-btn w-9 h-9"
                        >
                            <X size={18} />
                        </button>
                    </div>


                    <div className='relative p-5'>
                        <div className='relative overflow-hidden rounded-2xl p-5 bg-linear-to-br from-indigo-500/20 via-violet-500/10 to-fuchsia-500/10 ring-1 ring-inset ring-violet-400/20'>
                            <div className='pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-violet-500/30 blur-2xl' />
                            <div className='relative flex justify-between items-start'>
                                <div>
                                    <p className='text-slate-400 text-[11px] font-semibold uppercase tracking-[0.14em]'>
                                        Current Plan
                                    </p>
                                    <h3 className='mt-1 text-white text-[26px] font-semibold capitalize tracking-tight'>
                                        {userData?.plan || "free"}
                                    </h3>
                                </div>
                                <div className='flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 ring-1 ring-inset ring-white/15'>
                                    <Crown size={18} className='text-amber-300' />
                                </div>
                            </div>

                            <div className='relative mt-5'>
                                <div className='flex justify-between items-center text-[12px] mb-2'>
                                    <span className='flex items-center gap-1.5 text-slate-300'><Coins size={13} className='text-amber-400' />Credits</span>
                                    <span className='font-semibold text-white tabular-nums'>{userData.credits || 0}<span className='text-slate-400 font-normal'>/{userData.totalCredits || 100}</span></span>
                                </div>

                                <div className='h-2 rounded-full bg-black/30 overflow-hidden'>
                                    <div className="h-full rounded-full bg-brand transition-all duration-500"
                                        style={{
                                            width: `${(
                                                (userData?.credits || 0) /
                                                (userData?.totalCredits || 1)
                                            ) * 100
                                                }%`
                                        }}
                                    />
                                </div>


                            </div>



                        </div>
                    </div>

                    <div className='relative px-5 flex-1 overflow-auto space-y-4 pb-5'>

                        <p className='text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500'>Upgrade</p>

                        <div className='rounded-2xl glass p-5'>
                            <div className='flex items-start justify-between'>
                                <div>
                                    <h3 className='text-white font-semibold'>Starter Plan</h3>
                                    <p className='text-slate-500 text-[12px] mt-0.5'>For regular personal use</p>
                                </div>
                                <p className='text-white text-[26px] font-semibold tracking-tight'>₹199</p>
                            </div>
                            <ul className='mt-4 space-y-2 text-[12.5px] text-slate-300'>
                                <li className='flex items-center gap-2'><Check size={14} className='text-emerald-400' />500 Credits</li>
                                <li className='flex items-center gap-2'><Check size={14} className='text-emerald-400' />Valid for 30 days</li>
                                <li className='flex items-center gap-2'><Check size={14} className='text-emerald-400' />Access to every agent</li>
                            </ul>
                            <button className='mt-5 w-full rounded-xl bg-white/[0.06] hover:bg-white/[0.1] ring-1 ring-inset ring-white/10 py-2.5 text-[13px] font-semibold text-white transition-colors cursor-pointer' onClick={() => handleUpgrade("starter")}>Upgrade</button>
                        </div>

                        <div className='relative rounded-2xl p-px bg-linear-to-b from-violet-400/70 via-fuchsia-500/30 to-indigo-500/20'>
                            <div className='rounded-[15px] bg-ink-900 p-5'>
                                <div className='flex items-start justify-between'>
                                    <div>
                                        <div className='flex items-center gap-2'>
                                            <h3 className='text-white font-semibold'>Pro Plan</h3>
                                            <span className='inline-flex items-center gap-1 rounded-full bg-brand px-2 py-0.5 text-[10px] font-semibold text-white'><Sparkles size={10} />Best value</span>
                                        </div>
                                        <p className='text-slate-500 text-[12px] mt-0.5'>For power users & builders</p>
                                    </div>
                                    <p className='text-white text-[26px] font-semibold tracking-tight'>₹499</p>
                                </div>
                                <ul className='mt-4 space-y-2 text-[12.5px] text-slate-300'>
                                    <li className='flex items-center gap-2'><Check size={14} className='text-violet-300' />1000 Credits</li>
                                    <li className='flex items-center gap-2'><Check size={14} className='text-violet-300' />Valid for 30 days</li>
                                    <li className='flex items-center gap-2'><Check size={14} className='text-violet-300' />Access to every agent</li>
                                </ul>
                                <button className='mt-5 w-full rounded-xl bg-brand py-2.5 text-[13px] font-semibold text-white shadow-[0_8px_24px_-10px_rgba(139,92,246,0.9)] hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer' onClick={() => handleUpgrade("pro")}>Upgrade to Pro</button>
                            </div>
                        </div>

                        <p className='flex items-center justify-center gap-1.5 pt-1 text-[11px] text-slate-500'>
                            <ShieldCheck size={13} className='text-emerald-400/80' />
                            Secure payments powered by Razorpay
                        </p>
                    </div>








                </motion.div>
            </>
            }

        </AnimatePresence>
    )
}

export default BillingDrawer
