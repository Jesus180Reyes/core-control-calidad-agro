import { AiSummaryDialog } from '#/presentation/components/lotes/AiSummaryDialog'
import { useAiSummary } from '#/presentation/hooks/finished-lotes/useAiSummary'
import { useDownloadActa } from '#/presentation/hooks/finished-lotes/useDownloadActa'
import { useFinishedLotes } from '#/presentation/hooks/finished-lotes/useFinishedLotes'
import {
    countActiveFilters,
    type FiltrosLotesFinalizados,
} from '#/presentation/schema/finished-lotes/filtrosLotesFinalizadosSchema'
import { FinishedLotesTable } from '#/presentation/views/finished-lotes/FinishedLotesTable'

interface FinishedLotesViewProps {
    clienteId: number
    filtros: FiltrosLotesFinalizados
}

export function FinishedLotesView({ clienteId, filtros }: FinishedLotesViewProps) {
    const { lotes } = useFinishedLotes({ clienteId, filtros })
    const { descargarActa, loteDescargando } = useDownloadActa()
    const {
        lote: loteDelResumen,
        resumen,
        isPending: generandoResumen,
        isError: falloElResumen,
        generarResumen,
        reintentarResumen,
        cerrarResumen,
    } = useAiSummary()

    return (
        <>
            <FinishedLotesTable
                lotes={lotes}
                filtered={countActiveFilters(filtros) > 0}
                onDownloadActa={descargarActa}
                downloadingLotId={loteDescargando}
                onAiSummary={generarResumen}
                summarizingLotId={generandoResumen ? loteDelResumen?.id : undefined}
            />

            <AiSummaryDialog
                lote={loteDelResumen}
                resumen={resumen}
                isPending={generandoResumen}
                isError={falloElResumen}
                onRetry={reintentarResumen}
                onClose={cerrarResumen}
            />
        </>
    )
}
