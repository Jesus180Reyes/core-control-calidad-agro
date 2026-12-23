export function LotStatusBadge({ estado }: { estado: string }) {
    return (
        <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
            {estado}
        </span>
    )
}
