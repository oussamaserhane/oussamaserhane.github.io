import type { HTMLAttributes } from 'react';
import { cn } from '../../lib/utils';
export function Badge({className,...props}:HTMLAttributes<HTMLSpanElement>) { return <span className={cn('inline-flex rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-500',className)} {...props}/>; }
