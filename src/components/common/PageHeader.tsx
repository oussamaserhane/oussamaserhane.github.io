export function PageHeader({eyebrow,title,description}:{eyebrow:string;title:string;description?:string}){
  return <div className="border-b border-slate-200 bg-white"><div className="mx-auto max-w-6xl px-5 pb-10 pt-12 md:px-8 md:pb-14 md:pt-16"><p className="text-xs font-semibold uppercase tracking-[.2em] text-orange-600">{eyebrow}</p><h1 className="mt-3 max-w-4xl font-display text-4xl font-bold tracking-[-.03em] text-slate-950 md:text-5xl">{title}</h1>{description&&<p className="mt-4 max-w-3xl text-base leading-8 text-slate-500 md:text-lg">{description}</p>}</div></div>;
}
