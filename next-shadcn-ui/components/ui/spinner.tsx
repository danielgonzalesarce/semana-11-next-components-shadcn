export function Spinner({ className = '' }: { className?: string }) {
    return (
        <div className={`inline-flex h-6 w-6 items-center justify-center ${className}`}>
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
        </div>
    )
}
