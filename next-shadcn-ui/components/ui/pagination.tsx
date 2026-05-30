interface PaginationProps {
    currentPage: number
    totalPages: number
    onPageChange: (page: number) => void
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
    if (totalPages <= 1) return null

    return (
        // TAREA-01-PAGINATION: componente Pagination usado en la seccion Tareas.
        <div className="mx-auto flex w-fit items-center gap-3 rounded-xl border border-border bg-card px-3 py-2 shadow-sm">
            <button
                type="button"
                onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                className="rounded-md border border-border px-3 py-1.5 text-sm leading-none hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
                disabled={currentPage === 1}
            >
                Anterior
            </button>
            <div className="min-w-24 text-center text-sm text-muted-foreground">
                Pagina {currentPage} de {totalPages}
            </div>
            <button
                type="button"
                onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                className="rounded-md border border-border px-3 py-1.5 text-sm leading-none hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
                disabled={currentPage === totalPages}
            >
                Siguiente
            </button>
        </div>
    )
}
