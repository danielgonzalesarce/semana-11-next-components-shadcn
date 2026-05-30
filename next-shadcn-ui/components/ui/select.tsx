import * as React from 'react'
import { cn } from '@/lib/utils'

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    value: string
    onValueChange: (value: string) => void
}

export function Select({ className, value, onValueChange, children, ...props }: SelectProps) {
    return (
        <select
            value={value}
            onChange={(event) => onValueChange(event.target.value)}
            className={cn(
                'flex h-9 w-full rounded-md border border-input bg-card px-3 py-1.5 text-sm text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40',
                className,
            )}
            {...props}
        >
            {children}
        </select>
    )
}

export function SelectItem({ value, children }: React.PropsWithChildren<{ value: string }>) {
    return <option value={value}>{children}</option>
}
