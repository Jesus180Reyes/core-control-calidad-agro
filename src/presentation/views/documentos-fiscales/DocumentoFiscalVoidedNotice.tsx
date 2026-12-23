import { formatDate } from '#/presentation/helpers/date/formatDate'
import { useGetDetalleDocumentoFiscal } from '#/presentation/hooks/documentos-fiscales/useGetDetalleDocumentoFiscal'

interface DocumentoFiscalVoidedNoticeProps {
    documentoId: number
}

export function DocumentoFiscalVoidedNotice({
    documentoId,
}: DocumentoFiscalVoidedNoticeProps) {
    const { documento } = useGetDetalleDocumentoFiscal({ documentoId })

    if (documento.isActive !== 0) return null

    return (
        <section
            aria-label="Anulación"
            className="rounded-2xl border border-destructive/30 bg-destructive/6 px-5 py-4"
        >
            <p className="text-sm font-bold text-destructive">
                Anulado
                {documento.anulado_por && ` por ${documento.anulado_por}`}
                {documento.anulado_en && ` el ${formatDate(documento.anulado_en)}`}
            </p>
            {documento.motivo_anulacion && (
                <p className="mt-1 text-sm text-text-main">
                    {documento.motivo_anulacion}
                </p>
            )}
        </section>
    )
}
