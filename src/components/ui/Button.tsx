import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/utils';
export function Button({className,children,...props}:ButtonHTMLAttributes<HTMLButtonElement>&{children:ReactNode}){
  return <button className={cn('focus-ring inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-orange-300 hover:text-orange-700',className)} {...props}>{children}</button>;
}
