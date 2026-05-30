"use client"

import * as React from 'react'
import { cn } from '@/lib/utils'

interface DialogContextValue {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const DialogContext = React.createContext<DialogContextValue | null>(null)

export function Dialog({
  open,
  onOpenChange,
  children,
}: React.PropsWithChildren<{ open: boolean; onOpenChange: (open: boolean) => void }>) {
  return <DialogContext.Provider value={{ open, onOpenChange }}>{children}</DialogContext.Provider>
}

export function DialogTrigger({
  asChild,
  children,
}: React.PropsWithChildren<{ asChild?: boolean }>) {
  const context = React.useContext(DialogContext)
  if (!context) throw new Error('DialogTrigger must be inside Dialog')

  if (!asChild) {
    return (
      <button type="button" onClick={() => context.onOpenChange(true)}>
        {children}
      </button>
    )
  }

  const child = React.Children.only(children)
  return React.cloneElement(child as React.ReactElement<any>, {
    onClick: () => context.onOpenChange(true),
  })
}

export function DialogContent({ className, children }: React.PropsWithChildren<{ className?: string }>) {
  const context = React.useContext(DialogContext)
  if (!context) throw new Error('DialogContent must be inside Dialog')

  if (!context.open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-foreground/35 backdrop-blur-[2px]" onClick={() => context.onOpenChange(false)} />
      <div className={cn('relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-xl', className)}>
        {children}
      </div>
    </div>
  )
}

export function DialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col gap-1 border-b border-border px-5 py-4', className)} {...props} />
}

export function DialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col gap-3 border-t border-border bg-muted/30 px-5 py-4 sm:flex-row sm:justify-end', className)} {...props} />
}

export function DialogTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={cn('text-base font-semibold tracking-tight', className)} {...props} />
}

export function DialogDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-sm text-muted-foreground', className)} {...props} />
}
