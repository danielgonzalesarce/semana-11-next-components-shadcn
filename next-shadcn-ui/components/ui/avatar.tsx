import * as React from 'react'
import { cn } from '@/lib/utils'

export function Avatar({ className, ...props }: React.ComponentProps<'div'>) {
    return <div className={cn('inline-flex h-10 w-10 overflow-hidden rounded-full bg-muted', className)} {...props} />
}

export function AvatarImage({ className, ...props }: React.ComponentProps<'img'>) {
    return <img className={cn('h-full w-full object-cover', className)} {...props} />
}

export function AvatarFallback({ className, children, ...props }: React.ComponentProps<'div'>) {
    return (
        <div className={cn('flex h-full w-full items-center justify-center bg-muted text-sm font-semibold text-foreground', className)} {...props}>
            {children}
        </div>
    )
}
