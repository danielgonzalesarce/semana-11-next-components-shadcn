import * as React from 'react'
import { cn } from '@/lib/utils'

type CalendarProps = {
    value: string
    onChange: (value: string) => void
    className?: string
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'>

export function Calendar({ className, value, onChange, ...props }: CalendarProps) {
    return (
        <input
            type="date"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className={cn(
                'flex h-9 w-full rounded-md border border-input bg-card px-3 py-1.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40',
                className,
            )}
            {...props}
        />
    )
}
