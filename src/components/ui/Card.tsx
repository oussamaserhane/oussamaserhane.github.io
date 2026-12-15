import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';
export function Card({className,...props}:HTMLAttributes<HTMLDivElement>) { return <div className={cn('rounded-xl border border-slate-200 bg-white p-5 shadow-[0_8px_24px_-20px_rgba(15,23,42,.25)] transition duration-200 hover:border-slate-300 hover:shadow-[0_12px_30px_-22px_rgba(15,23,42,.35)]',className)} {...props}/>; }
