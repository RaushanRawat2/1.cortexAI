import { ArrowUp, Code2, FileText, Globe, ImageIcon, Loader2, MessageSquare, Mic, MicOff, Paperclip, Presentation, X, Zap } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import sendMessage from '../features/sendMessage'
import { useDispatch, useSelector } from 'react-redux'
import { addMessage, setArtifacts, setIsLoading, setMessages } from '../redux/messageSlice'
import { createConversation } from '../features/createConversation'
import { addConversation, setConvTitle, setSelectedConversation } from '../redux/conversationSlice'
import { updateConversation } from '../features/updateConversation'
import { useRef } from 'react'


function ChatInput() {
  const [value, setValue] = useState("")
  const [selectedAgent, setSelectedAgent] = useState("Auto")
  const { selectedConversation } = useSelector(state => state.conversation)
  const { messages, isLoading } = useSelector(state => state.message)
  const [selectedFile, setSelectedFile] = useState(null)
  const [listening, setListening] = useState(false)
  const recognitionRef = useRef(null)
  const fileRef = useRef(null)
  const dispatch = useDispatch()


  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition()
    recognition.lang = "en-US"
    recognition.interimResults = true;
    recognition.continuous = true;

    recognition.onresult = (event) => {
      let transcript = ""

      for (let index = event.resultIndex; index < event.results.length; index++) {

        transcript += event.results[index][0].transcript
      }
      setValue(transcript)
    }

    recognition.onend = () => {
      setListening(false)
    }

    recognitionRef.current = recognition
  }, [])

  const toggleMic = () => {
    if (!recognitionRef.current) {
      alert("speech recognition not supported")
    }
    if (listening) {
      recognitionRef.current.stop()
      setListening(false)
    } else {
      recognitionRef.current.start()
      setListening(true)
    }

  }








  const handleSendMessage = async () => {
    dispatch(setIsLoading(true))
    let conversation = selectedConversation
    if (!conversation) {
      dispatch(setMessages([]))
      const conv = await createConversation()
      dispatch(setSelectedConversation(conv))

      dispatch(addConversation(conv))
      conversation = conv
    }

    if (conversation.title == "New Chat") {
      await updateConversation({ id: conversation?._id, title: value.trim() })
      dispatch(setConvTitle({ conversationId: conversation?._id, title: value.slice(0, 40) }))
    }


    console.log(selectedFile)
    const formData = new FormData()
    formData.append("prompt", value.trim())
    formData.append("conversationId", conversation?._id)
    formData.append("agent", selectedAgent.toLowerCase())
    if (selectedFile) {
      formData.append("file", selectedFile)
    }



    dispatch(addMessage({ role: "user", content: value.trim() }))
    setValue("")
    const data = await sendMessage(formData)
    dispatch(setIsLoading(false))
    setSelectedFile(null)
    dispatch(setArtifacts(data.artifacts || []))
    dispatch(addMessage({ role: "assistant", content: data?.answer, images: data?.images }))
    console.log(data)
  }

  const agents = [
    {
      id: "auto",
      icon: Zap,
      label: "Auto"
    },

    {
      id: "chat",
      icon: MessageSquare,
      label: "Chat"
    },

    {
      id: "coding",
      icon: Code2,
      label: "Coding"
    },

    {
      id: "pdf",
      icon: FileText,
      label: "PDF"
    },

    {
      id: "ppt",
      icon: Presentation,
      label: "PPT"
    },

    {
      id: "vision",
      icon: ImageIcon,
      label: "Vision"
    },

    {
      id: "search",
      icon: Globe,
      label: "Search"
    }

  ]

  return (
    <div className='w-full px-3 md:px-6 pt-2 pb-4 md:pb-5'>
      <div className='max-w-3xl mx-auto'>

        {/* gradient border lights up while typing */}
        <div className='rounded-[22px] p-px bg-linear-to-b from-white/[0.12] to-white/[0.03] focus-within:from-violet-500/60 focus-within:to-indigo-500/20 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] transition-colors duration-300'>
          <div className='flex flex-col gap-2 rounded-[21px] bg-ink-900/90 backdrop-blur-xl px-3.5 pt-3 pb-2.5'>

            <div className='flex gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'>
              {agents.map((agent) => {
                const isActive = selectedAgent === agent.label
                const Icon = agent.icon
                return (
                  <div
                    key={agent.id}
                    onClick={() => setSelectedAgent(agent.label)}
                    className={`
                shrink-0
                cursor-pointer
                select-none
                inline-flex
                items-center
                gap-1.5
                px-3
                py-1.5
                rounded-full
                text-[12px]
                font-medium
                border
                transition-all
                duration-200

                ${isActive
                        ? "bg-brand text-white border-transparent shadow-[0_4px_14px_-4px_rgba(139,92,246,0.8)]"
                        : "bg-white/[0.03] text-slate-400 border-white/[0.07] hover:bg-white/[0.07] hover:text-slate-200"
                      }
              `}>

                    <Icon size={13}
                      className={
                        isActive
                          ? "text-white"
                          : "text-slate-500"
                      } />

                    {agent.label}

                  </div>
                )

              })}
            </div>

            {
              selectedFile && <div className='mt-1'>

                <div className='inline-flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.04] pl-2 pr-2.5 py-2'>
                  {
                    selectedFile?.type === "application/pdf" ? <div className='flex items-center justify-center w-9 h-9 rounded-lg bg-rose-500/10 ring-1 ring-inset ring-rose-400/20'>
                      <FileText size={16}

                        className="text-rose-400"
                      />
                    </div> : selectedFile.type.startsWith("image/") && <img src={URL.createObjectURL(selectedFile)} className="h-9 w-9 rounded-lg object-cover ring-1 ring-white/10"
                    />
                  }

                  <div className='min-w-0'>
                    <p className='max-w-[220px] truncate text-[12px] font-medium text-slate-200'>
                      {selectedFile?.name}
                    </p>
                    <p className='text-[10.5px] text-slate-500'>
                      {Math.ceil(selectedFile.size)}KB
                    </p>

                  </div>
                  <button className='ml-1 icon-btn w-6 h-6 rounded-md' onClick={() => { setSelectedFile(null); fileRef.current.value = "" }}><X size={13} /></button>
                </div>


              </div>
            }


            <textarea
              placeholder='Ask anything...'
              onChange={(e) => setValue(e.target.value)}
              value={value}
              className="w-full px-1 bg-transparent outline-none resize-none text-[14.5px] text-slate-100 placeholder:text-slate-500 leading-relaxed [scrollbar-width:none] [&::-webkit-scrollbar]:hidden disabled:opacity-50"
              rows={3}
            />
            <div className='flex items-center justify-between'>
              <div className='flex items-center gap-1'>

                <input type="file" accept='.pdf,image/*' hidden ref={fileRef} onChange={(e) => {
                  const file = e.target.files[0]
                  if (file) {
                    setSelectedFile(file)
                  }
                }} />

                <button className='icon-btn' title='Attach a PDF or image' onClick={() => fileRef.current.click()}>
                  <Paperclip size={16} />
                </button>
                <button
                  onClick={toggleMic}
                  title={listening ? "Stop voice input" : "Voice input"}
                  className={`icon-btn ${listening ? "bg-rose-500/15! text-rose-400! ring-1 ring-rose-400/30 animate-pulse" : ""}`}>
                 {listening?<Mic size={16} />:<MicOff size={16}/>} 
                </button>
              </div>
              <button
                disabled={!value && isLoading}
                onClick={handleSendMessage}
                className={`flex items-center justify-center w-9 h-9 rounded-xl border-none cursor-pointer transition-all duration-200 ${value.trim() ? "bg-brand text-white shadow-[0_6px_18px_-6px_rgba(139,92,246,0.9)] hover:brightness-110 active:scale-95" : "bg-white/[0.05] text-slate-600 cursor-not-allowed"}`}>
                {isLoading ? <Loader2 size={16} className='animate-spin' /> : <ArrowUp size={17} strokeWidth={2.4} />}
              </button>
            </div>
          </div>
        </div>

        <p className='mt-2.5 text-center text-[11px] text-slate-600'>
          CortexAI can make mistakes. Check important information.
        </p>
      </div>
    </div >
  )
}

export default ChatInput
