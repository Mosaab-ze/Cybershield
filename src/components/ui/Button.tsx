import { ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function Button({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={cn('cyber-button-primary disabled:cursor-not-allowed disabled:opacity-60', className)} {...props} />;
}
