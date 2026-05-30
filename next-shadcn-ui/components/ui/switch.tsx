import * as React from 'react'
import { cn } from '@/lib/utils'

export function Switch({
    checked,
    onCheckedChange,
    className,
    ...props
}: {
    checked: boolean
    onCheckedChange: (checked: boolean) => void
    className?: string
} & React.InputHTMLAttributes<HTMLInputElement>) {
    return (
        <label className={cn('inline-flex cursor-pointer items-center gap-2', className)}>
            <span className="relative inline-flex h-6 w-11 items-center rounded-full bg-border transition-colors duration-200"
                aria-checked={checked}
            >
                <input
                    type="checkbox"
                    checked={checked}
                    onChange={(event) => onCheckedChange(event.target.checked)}
                    className="sr-only"
                    {...props}
                />
                <span className={cn(
                    'pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200',
                    checked ? 'translate-x-5' : 'translate-x-1',
                )} />
            </span>
        </label>
    )
}
