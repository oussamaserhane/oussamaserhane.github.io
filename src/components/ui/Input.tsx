import type { InputHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';
export function Input({className,...props}:InputHTMLAttributes<HTMLInputElement>) { return <input className={cn('focus-ring w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500',className)} {...props}/>; }
