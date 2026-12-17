import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from "motion/react"
import { Sparkles } from 'lucide-react'
function LoadingAnimation() {

    const Thinking_Lables = ["Thinking", "Analyzing", "Reasoning", "Generating"]
    const [labelIndex, setLabelIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setLabelIndex((prev) => (prev + 1) % Thinking_Lables.length)
        }, 1800)
        return () => clearInterval(interval)
    }, [])

    const label = Thinking_Lables[labelIndex]

    return (
        <div className='flex items-center gap-3 py-1'>
            <div className='relative w-7 h-7 flex items-center justify-center shrink-0'>
                {
                    [0, 0.45, 0.9].map((delay, i) => (
                        <motion.div
                            key={i}
                            className="absolute inset-0 rounded-[30%] border border-accent-400/40"
                            initial={{ scale: 0.6, opacity: 0.6 }}
                            animate={{ scale: 1.8, opacity: 0 }}
                            transition={{
                                duration: 1.8,
                                repeat: Infinity,
                                delay,
                                ease: "easeOut",
                            }}

                        />
                    ))
                }

                <motion.div
                    className="relative w-7 h-7 rounded-[30%] bg-brand flex items-center justify-center"
                    style={{ boxShadow: "0 0 18px rgba(13,148,136,0.6)" }}
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                >
                    <Sparkles size={14} className="text-white" />
                </motion.div>
            </div>
            <div className='flex overflow-hidden'>
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={label}
                        className="flex"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                        {
                            label.split("").map((ch, i) => (
                                <motion.div
                                    key={i}
                                    className="text-[13.5px] font-medium tracking-wide text-accent-200"
                                    animate={{ opacity: [0.3, 1, 0.3] }}
                                    transition={{
                                        duration: 1.4,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: i * 0.07,
                                    }}

                                >
                                    {ch}
                                </motion.div>
                            ))
                        }

                    </motion.div>
                </AnimatePresence>
            </div>

        </div>
    )
}

export default LoadingAnimation
