import { Check, Copy, ExternalLink, FileX2, X } from 'lucide-react'
import React from 'react'
import { useState } from 'react'
import Markdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'
import Logo from './Logo'
function MessageBubble({ role, content, images }) {
  const isUser = role === "user"
  const [lightBox, setLightBox] = useState(null)
  const [copiedCode, setCopiedCode] = useState("")

  const copyCode = async (code) => {
    await navigator.clipboard.writeText(code)
    setCopiedCode(code)
    setTimeout(() => {
      setCopiedCode("")
    }, 2000)
  }


  return (
    <div className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && <Logo size={28} className='mt-0.5' />}
      <div className={`min-w-0 break-words overflow-hidden leading-relaxed text-[14.5px] [&>*:last-child]:mb-0
        ${isUser
          ? "w-fit max-w-[85%] md:max-w-[75%] px-4 py-2.5 rounded-2xl rounded-tr-md bg-brand text-white shadow-[0_10px_30px_-14px_rgba(139,92,246,0.9)]"
          : "flex-1 text-slate-300 pt-0.5"
        }`}>


        {images.length > 0 && (
          <div className='flex flex-wrap gap-3 mb-4'>
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setLightBox(img)}
                loading="lazy"
                onError={(e) => e.currentTarget.remove()}
                className="w-40 h-28 rounded-xl object-cover ring-1 ring-white/10 cursor-zoom-in hover:ring-violet-400/40 hover:brightness-110 transition"

              />
            ))}
          </div>
        )}


        <Markdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: ({ children }) => (
              <h1 className='text-[22px] font-semibold tracking-tight text-white mt-6 mb-3 first:mt-0'>{children}</h1>
            ),
            h2: ({ children }) => (
              <h2 className='text-[18px] font-semibold tracking-tight text-white mt-6 mb-3 pb-2 border-b border-white/[0.06] first:mt-0'>{children}</h2>
            ),
            h3: ({ children }) => (
              <h3 className='text-[15.5px] font-semibold text-slate-100 mt-5 mb-2 first:mt-0'>{children}</h3>
            ),
            p: ({ children }) => (
              <p className='mb-3 whitespace-pre-wrap break-words'>{children}</p>
            ),
            strong: ({ children }) => (
              <strong className={`font-semibold ${isUser ? "" : "text-slate-100"}`}>{children}</strong>
            ),
            ul: ({ children }) => (
              <ul className='list-disc pl-5 space-y-1.5 my-3 marker:text-violet-400'>{children}</ul>
            ),
            ol: ({ children }) => (
              <ol className='list-decimal pl-5 space-y-1.5 my-3 marker:text-violet-400 marker:font-medium'>{children}</ol>
            ),
            blockquote: ({ children }) => (
              <blockquote className='my-4 border-l-2 border-violet-400/60 bg-violet-500/[0.05] rounded-r-lg pl-4 pr-3 py-2 text-slate-400'>{children}</blockquote>
            ),
            hr: () => (
              <hr className='my-6 border-white/[0.08]' />
            ),
            table: ({ children }) => (
              <div className='overflow-x-auto my-4 rounded-xl border border-white/[0.08]'>
                <table className='min-w-full text-[13px] border-collapse'>
                  {children}
                </table>
              </div>
            ),
            th: ({ children }) => (

              <th className='bg-white/[0.04] px-3.5 py-2.5 text-left font-semibold text-slate-200 border-b border-white/[0.08]'>
                {children}
              </th>

            ),
            td: ({ children }) => (

              <td className='px-3.5 py-2.5 border-t border-white/[0.05] text-slate-300'>
                {children}
              </td>

            ),

            a: ({ href, children }) => (

              <a href={href}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1 font-medium underline underline-offset-2 transition-colors ${isUser ? "text-white decoration-white/50" : "text-violet-300 decoration-violet-400/40 hover:text-violet-200 hover:decoration-violet-300"}`}
              >
                {children}
                <ExternalLink size={13} />
              </a>

            ),
            code: ({ className, children }) => {
              const value = String(children).trim()
              

              if (!className) {
                return (
                  <code className={`px-1.5 py-0.5 rounded-md font-mono text-[0.86em] ${isUser ? "bg-white/20 text-white" : "bg-violet-500/10 text-violet-200 ring-1 ring-inset ring-violet-400/15"}`}>
                    {value}
                  </code>
                )

              }

              const language = className.replace("language-", "")

              return (
                <div className='my-4 overflow-hidden rounded-xl border border-white/[0.08] bg-[#0b0d13] shadow-lg shadow-black/30'>
                  <div className='flex items-center justify-between bg-white/[0.03] border-b border-white/[0.06] px-4 py-2'>
                    <div className='flex items-center gap-3'>
                      <div className='flex gap-1.5'>
                        <span className='h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80' />
                        <span className='h-2.5 w-2.5 rounded-full bg-[#febc2e]/80' />
                        <span className='h-2.5 w-2.5 rounded-full bg-[#28c840]/80' />
                      </div>
                      <span className='font-mono uppercase tracking-wider text-[11px] text-slate-500'>
                        {language}
                      </span>
                    </div>
                    <button className='flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer' 
                    onClick={() => copyCode(value)}>
                      {
                        copiedCode == value ?
                          <>
                            <Check size={13} className='text-emerald-400'/>
                            Copied
                          </> :
                          <><Copy size={13} />Copy</>
                      }
                    </button>
                  </div>


                  <SyntaxHighlighter
                    language={language}
                    style={oneDark}
                    wrapLongLines
                    showLineNumbers
                    lineNumberStyle={{ color: "#3b4252", minWidth: "2.25em" }}
                    codeTagProps={{ style: { fontFamily: '"JetBrains Mono", ui-monospace, Menlo, monospace' } }}
                    customStyle={{
                      margin: 0,
                      padding: "16px",
                      background: "transparent",
                      fontSize: "13px",
                    }}

                  >
                    {value}
                  </SyntaxHighlighter>


                </div>
              )
            },
          img:({src})=>{
            if(!src)return null;
            return (
              <img
                src={src}
                onClick={() => setLightBox(src)}
                loading="lazy"
                onError={(e) => e.currentTarget.remove()}
                className="max-w-full sm:max-w-md rounded-2xl ring-1 ring-white/10 cursor-zoom-in hover:ring-violet-400/40 hover:brightness-110 transition my-2"
              />
            )
          }





          }}
        >
          {content}
        </Markdown>



      </div>
      {lightBox &&
        <div className='fixed inset-0 z-[70] bg-black/85 backdrop-blur-md flex items-center justify-center p-6 animate-fade-up'>
          <button
            className='absolute top-5 right-5 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors cursor-pointer'
            onClick={() => setLightBox(null)}
          >
            <X />
          </button>
          <img
            src={lightBox}
            className="max-w-[90vw] max-h-[85vh] rounded-2xl ring-1 ring-white/10 shadow-2xl shadow-black/60 object-contain"

          />

        </div>}
    </div>
  )
}

export default MessageBubble
