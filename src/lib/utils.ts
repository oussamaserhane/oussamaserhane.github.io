import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
export const isRealLink = (value?: string) => Boolean(value && value !== 'TO_BE_ADDED');
