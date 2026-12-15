import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
export function SectionWrapper({id,eyebrow,title,description,children,className=''}:{id?:string;eyebrow?:string;title?:string;description?:string;children:ReactNode;className?:string}) {
  return <motion.section id={id} data-guide-section={id} className={`mx-auto w-full max-w-6xl px-5 py-14 md:px-8 md:py-20 ${className}`} initial={{opacity:0,y:10}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.4}}>
    {(eyebrow||title||description) && <div className="mb-8 border-b border-slate-200 pb-5 md:flex md:items-end md:justify-between md:gap-10"><div>{eyebrow&&<p className="mb-2 text-xs font-semibold uppercase tracking-[.18em] text-orange-600">{eyebrow}</p>}{title&&<h2 className="font-display text-3xl font-bold tracking-[-.025em] text-slate-950 md:text-4xl">{title}</h2>}</div>{description&&<p className="mt-3 max-w-xl text-sm leading-7 text-slate-500 md:mt-0 md:text-base">{description}</p>}</div>}
    {children}
  </motion.section>;
}
