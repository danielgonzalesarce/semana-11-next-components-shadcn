import * as React from 'react'
import { cn } from '@/lib/utils'

export function Alert({
    title,
    description,
    variant = 'default',
    className,
}: {
    title: string
    description: string
    variant?: 'default' | 'destructive' | 'success' | 'warning'
    className?: string
}) {
    const variantClasses = {
        default: 'border-border bg-background text-foreground',
        destructive: 'border-destructive/30 bg-destructive/10 text-destructive',
        success: 'border-emerald-300 bg-emerald-100 text-emerald-900',
        warning: 'border-amber-300 bg-amber-100 text-amber-900',
    }

    return (
        <div className={cn('rounded-xl border px-3 py-2.5', variantClasses[variant], className)}>
            <p className="text-sm font-semibold">{title}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
        </div>
    )
}
