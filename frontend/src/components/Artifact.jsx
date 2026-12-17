import { Check, Code2, Copy, Eye, PanelRightClose, PanelRightOpen, X } from 'lucide-react'
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { AnimatePresence, easeInOut, motion } from "motion/react"
import Editor from '@monaco-editor/react';

// editor colours matched to the app background
const defineEditorTheme = (monaco) => {
  monaco.editor.defineTheme("cortex-dark", {
    base: "vs-dark",
    inherit: true,
    rules: [],
    colors: {
      "editor.background": "#0b0d13",
      "editorGutter.background": "#0b0d13",
      "editorLineNumber.foreground": "#3b4252",
      "editorLineNumber.activeForeground": "#5eead4",
      "scrollbarSlider.background": "#ffffff14",
      "scrollbarSlider.hoverBackground": "#ffffff22"
    }
  })
}

function Artifact() {
  const [collapsed, setCollapsed] = useState(false)
  const { artifacts } = useSelector(state => state.message)
  const [tab, setTab] = useState("code")
  const [activeFile, setActiveFile] = useState(0)
  const [copied, setCopied] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  if (artifacts.length == 0) return;



  const file = artifacts[0]?.files[activeFile]
  const htmlFile = artifacts[0]?.files?.find(f => f.name == "index.html")
  const cssFile = artifacts[0]?.files?.find(f => f.name == "style.css")
  const jsFile = artifacts[0]?.files?.find(f => f.name == "script.js")

  const canPreview = Boolean(htmlFile)

  const previewDoc = `
  <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
     ${cssFile?.content || ""}
    </style>
</head>
<body>
 ${htmlFile?.content || ""} 
<script>
    ${jsFile?.content || ""}
</script>    
</body>
</html>`


  const handleCopy = async () => {
    await navigator.clipboard.writeText(file?.content || "")
    setCopied(true)
    setTimeout(() => {
      setCopied(false)
    }, 2000)
  }

  const detectLanguage = (fileName = "") => {
    const name = fileName.toLowerCase()

    if (name.endsWith(".html"))
      return "html";

    if (name.endsWith(".css"))
      return "css";

    if (name.endsWith(".js"))
      return "javascript";

    if (name.endsWith(".jsx"))
      return "javascript";

    if (name.endsWith(".ts"))
      return "typescript";

    if (name.endsWith(".tsx"))
      return "typescript";

    if (name.endsWith(".json"))
      return "json";

    if (name.endsWith(".py"))
      return "python";

    if (name.endsWith(".java"))
      return "java";

    if (name.endsWith(".cpp"))
      return "cpp";

    if (name.endsWith(".c"))
      return "c";

    return "plaintext";

  }

  const PanelContent = ({onClose}) => {
    return (
      <>
        {!collapsed ? <div className='flex flex-col h-full bg-ink-900/90 backdrop-blur-xl'>

          <div className='h-16 px-3 border-b border-white/[0.06] flex items-center gap-2.5 shrink-0'>
            <button className='icon-btn' title='Close panel' onClick={onClose ?? (() => setCollapsed(true))}>
              {onClose?<X size={16}/>:<PanelRightClose size={17} />}
            </button>
            <div className='flex items-center gap-2.5 flex-1 min-w-0'>
              <div className='flex items-center justify-center w-8 h-8 rounded-xl bg-accent-500/10 ring-1 ring-inset ring-accent-400/20 shrink-0'>
                <Code2 className="text-accent-300" size={14} />
              </div>
              <div className='min-w-0'>
                <div className='text-[13px] font-semibold text-slate-100 truncate'>{artifacts[0]?.title}</div>
                <div className='text-[10.5px] text-slate-500'>{artifacts[0]?.files?.length} files · Artifact</div>
              </div>
            </div>

            <button
              onClick={handleCopy}
              title='Copy file'
              className='icon-btn'
            >
              {copied ? <Check size={15} className='text-emerald-400' /> : <Copy size={15} />}
            </button>
            {canPreview &&
              <div className='flex items-center gap-0.5 bg-white/[0.04] border border-white/[0.07] p-0.5 rounded-xl'>
                <button
                  onClick={() => setTab("code")}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[11.5px] font-medium rounded-[10px] transition-all duration-150 cursor-pointer
                  ${tab === "code" ? "bg-brand text-white shadow-[0_4px_12px_-4px_rgba(13,148,136,0.8)]" : "text-slate-400 hover:text-slate-200"}`}
                >
                  <Code2 size={12} /> Code
                </button>
                <button
                  onClick={() => setTab("preview")}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 text-[11.5px] font-medium rounded-[10px] transition-all duration-150 cursor-pointer
                  ${tab === "preview" ? "bg-brand text-white shadow-[0_4px_12px_-4px_rgba(13,148,136,0.8)]" : "text-slate-400 hover:text-slate-200"}`}
                >
                  <Eye size={12} /> Preview
                </button>
              </div>}

          </div>
          {tab === "code" && <div className='flex gap-1 px-3 py-2 border-b border-white/[0.06] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden shrink-0'>
            {
              artifacts[0]?.files?.map((f, index) => (
                <button
                  key={f?.name || index}
                  onClick={() => setActiveFile(index)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-[11.5px] whitespace-nowrap transition-all duration-150 cursor-pointer ${activeFile === index ? "bg-accent-500/15 text-accent-200 ring-1 ring-inset ring-accent-400/25" : "text-slate-500 hover:text-slate-200 hover:bg-white/[0.04]"}`}
                >
                  {f?.name}

                </button>
              ))
            }
          </div>}


          <div className='flex-1 overflow-hidden'>
            {(tab == "preview" && canPreview) ? <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className='w-full h-full p-2'
            >
              <iframe title='preview' srcDoc={previewDoc} sandbox='allow-scripts' className='w-full h-full bg-white rounded-xl ring-1 ring-white/10' />
            </motion.div>
              :
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className='w-full h-full'
              >
                <Editor
                  theme='cortex-dark'
                  beforeMount={defineEditorTheme}
                  language={detectLanguage(file?.name)}
                  value={file?.content}
                  options={{ readOnly: true, minimap: { enabled: false }, fontSize: 13, fontFamily: '"JetBrains Mono", Menlo, monospace', fontLigatures: true, wordWrap: "on", automaticLayout: true, scrollBeyondLastLine: false, padding: { top: 16 }, lineNumbers: "on", renderLineHighlight: "none" }}

                />

              </motion.div>
            }

          </div>


        </div> :
          <div className='hidden lg:flex h-full bg-ink-900/80 backdrop-blur-xl flex-col items-center py-4 gap-3 shrink-0'>
            <button className='icon-btn' title='Open panel' onClick={() => setCollapsed(false)}>
              <PanelRightOpen size={17} />
            </button>
            <div className='flex items-center justify-center w-8 h-8 rounded-xl bg-accent-500/10 ring-1 ring-inset ring-accent-400/20'>
              <Code2 className="text-accent-300" size={14} />
            </div>
            <div className='flex items-center gap-2 flex-1 min-w-0'>
              <div
                className='text-[10px] font-semibold text-slate-500 tracking-[0.18em] uppercase whitespace-nowrap'
                style={{
                  writingMode: "vertical-lr",
                  transform: "rotate(180deg)"
                }}
              >{artifacts[0]?.title}</div>
            </div>
          </div>}
      </>
    )
  }





  return (
    <>

      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed bottom-36 right-4 z-40 flex items-center gap-2 px-4 py-2.5 rounded-full bg-brand text-white text-[12.5px] font-semibold shadow-[0_10px_30px_-8px_rgba(13,148,136,0.9)] hover:brightness-110 border-none cursor-pointer transition-all duration-150"

      >
        <Code2 size={14} />
        View Code
      </button>
      <AnimatePresence>
        {mobileOpen && <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={() => setMobileOpen(false)} className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />

          <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.25, ease: "easeInOut" }} className="lg:hidden fixed inset-y-0 right-0 z-50 w-[90vw] max-w-[440px] border-l border-white/[0.08] overflow-hidden shadow-2xl shadow-black/60">
            <PanelContent onClose={()=>setMobileOpen(false)}/>
          </motion.div>

        </>
        }

      </AnimatePresence>


      <motion.div
        initial={{ width: 440 }}
        animate={{ width: collapsed ? 56 : 440 }}
        transition={{
          duration: 0.25,
          ease: easeInOut
        }}
        className='hidden lg:flex h-full border-l border-white/[0.06] flex-col overflow-hidden shrink-0 '>

        <PanelContent />
      </motion.div>
    </>
  )
}

export default Artifact
