import * as React from 'react'
import { cn } from '@/lib/utils'

const badgeVariants = {
    default: 'bg-primary text-primary-foreground border border-transparent',
    secondary: 'bg-secondary text-secondary-foreground border border-transparent',
    outline: 'bg-background text-foreground border border-border',
    destructive: 'bg-destructive/10 text-destructive border border-destructive/20',
}

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: keyof typeof badgeVariants
    size?: 'sm' | 'md' | 'lg'
}

export function Badge({
    className,
    variant = 'default',
    size = 'md',
    ...props
}: BadgeProps) {
    const sizeClasses = {
        sm: 'text-xs px-2 py-0.5',
        md: 'text-sm px-3 py-1',
        lg: 'text-base px-4 py-1.5',
    }

    return (
        <span
            className={cn(
                'inline-flex items-center rounded-full font-semibold',
                badgeVariants[variant],
                sizeClasses[size],
                className,
            )}
            {...props}
        />
    )
}
