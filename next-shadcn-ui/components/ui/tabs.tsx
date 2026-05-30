"use client"

import * as React from 'react'
import { cn } from '@/lib/utils'

interface TabsContextValue {
    value: string
    onValueChange: (value: string) => void
}

const TabsContext = React.createContext<TabsContextValue | undefined>(undefined)

export function Tabs({
    className,
    value,
    defaultValue,
    onValueChange,
    children,
    ...props
}: React.ComponentProps<'div'> & {
    value?: string
    defaultValue: string
    onValueChange?: (value: string) => void
}) {
    const [internalValue, setInternalValue] = React.useState(defaultValue)
    const currentValue = value ?? internalValue

    const handleValueChange = (next: string) => {
        setInternalValue(next)
        onValueChange?.(next)
    }

    return (
        <TabsContext.Provider value={{ value: currentValue, onValueChange: handleValueChange }}>
            <div className={cn('space-y-4', className)} {...props}>
                {children}
            </div>
        </TabsContext.Provider>
    )
}

export function TabsList({ className, ...props }: React.ComponentProps<'div'>) {
    return <div className={cn('flex flex-wrap gap-1 rounded-xl border border-border bg-card p-1 shadow-sm', className)} {...props} />
}

export function TabsTrigger({
    value,
    children,
    className,
    ...props
}: React.ComponentProps<'button'> & { value: string }) {
    const context = React.useContext(TabsContext)
    if (!context) throw new Error('TabsTrigger must be used inside Tabs')
    const active = context.value === value

    return (
        <button
            type="button"
            onClick={() => context.onValueChange(value)}
            className={cn(
                'rounded-lg px-3 py-1.5 text-sm font-medium transition-all',
                active ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-muted',
                className,
            )}
            {...props}
        >
            {children}
        </button>
    )
}

export function TabsContent({ value, className, children, ...props }: React.ComponentProps<'div'> & { value: string }) {
    const context = React.useContext(TabsContext)
    if (!context) throw new Error('TabsContent must be used inside Tabs')

    if (context.value !== value) return null

    return (
        <div className={cn('rounded-xl border border-border bg-card p-5 shadow-sm', className)} {...props}>
            {children}
        </div>
    )
}
