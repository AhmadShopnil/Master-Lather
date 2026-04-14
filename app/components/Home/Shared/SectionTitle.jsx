import Link from 'next/link'
import React from 'react'

export default function SectionTitle({title,subtitle,link}) {
  return (
        <div className="text-center mb-3 md:mb-6 flex flex-col">
                    <span className="text-xl md:text-3xl font-black text-secondary mb-3 uppercase tracking-[0.1em] 
                      px-4 py-1">
                        {title}
                    </span>

                    {/* <div className="w-16 h-1 bg-primary mx-auto mb-6"></div> */}

                    <Link
                        href={link}
                        className="text-[10px] md:text-base font-black uppercase tracking-[0.3em] text-primary hover:text-secondary transition-colors inline-block pb-1 border-b-2 border-transparent hover:border-secondary"
                    >
                        {subtitle}
                    </Link>
                </div>

  )
}
