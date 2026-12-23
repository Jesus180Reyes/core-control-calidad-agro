import { cn } from '#/lib/utils'
import { EmptyValue } from '#/presentation/components/documentos-fiscales/DocumentoFiscalCells'
import { formatDateOnly } from '#/presentation/helpers/date/formatDateOnly'
import { formatDecimal } from '#/presentation/helpers/number/formatDecimal'
import { formatMoney } from '#/presentation/helpers/number/formatMoney'
import { useGetDetalleDocumentoFiscal } from '#/presentation/hooks/documentos-fiscales/useGetDetalleDocumentoFiscal'

interface SummaryField {
    label: string
    value: string | null
    mono?: boolean
    wide?: boolean
}

interface DocumentoFiscalSummaryProps {
    documentoId: number
    className?: string
}

export function DocumentoFiscalSummary({
    documentoId,
    className,
}: DocumentoFiscalSummaryProps) {
    const { documento } = useGetDetalleDocumentoFiscal({ documentoId })

    const isVoided = documento.isActive === 0

    const amounts = [
        { label: 'Exento', value: documento.importe_exento },
        { label: 'Exonerado', value: documento.importe_exonerado },
        ...documento.impuestos.flatMap((impuesto) => {
            const rate = `${Number(impuesto.tarifa)} %`

            return [
                { label: `Base gravada ${rate}`, value: impuesto.base_gravada },
                { label: `Impuesto ${rate}`, value: impuesto.impuesto },
            ]
        }),
    ]

    const fields: SummaryField[] = [
        { label: 'Emisión', value: formatDateOnly(documento.fecha_emision) },
        { label: 'Tipo de cambio', value: formatDecimal(documento.tipo_cambio) },
        { label: 'País destino', value: documento.pais_destino },
        { label: 'Ref. exención', value: documento.referencia_exencion, mono: true },
        {
            label: 'Documento aduanero',
            value: documento.documento_aduanero,
            mono: true,
            wide: true,
        },
        {
            label: documento.pais.etiqueta_autorizacion,
            value: documento.autorizacion,
            mono: true,
            wide: true,
        },
    ]

    return (
        <aside
            aria-label="Resumen del documento"
            className={cn(
                'space-y-6 rounded-2xl border border-border-ui bg-surface p-6 shadow-clay-card',
                className,
            )}
        >
            <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2.5 text-sm font-semibold text-text-muted">
                    {documento.tipo_documento}
                    <StatusPill isVoided={isVoided} />
                </div>
                <h2
                    className={cn(
                        'break-all font-mono text-xl font-bold tracking-tight text-text-main',
                        isVoided &&
                            'text-text-muted line-through decoration-destructive/60 decoration-2',
                    )}
                >
                    {documento.numero_completo}
                </h2>
                <div className="text-sm">
                    <p className="font-semibold text-text-main">{documento.cliente}</p>
                    <p className="text-text-muted">
                        {documento.pais.etiqueta_identificacion}{' '}
                        <span className="font-mono">{documento.cliente_rtn}</span>
                    </p>
                </div>
            </div>

            <div
                className={cn(
                    'rounded-2xl px-5 py-4',
                    isVoided ? 'bg-muted' : 'bg-brand-soft',
                )}
            >
                <p
                    className={cn(
                        'text-xs font-semibold',
                        isVoided ? 'text-text-muted' : 'text-brand',
                    )}
                >
                    Total
                </p>
                <p className="mt-1 break-words text-2xl font-extrabold tracking-tight tabular-nums text-text-main">
                    <span className="mr-1.5 text-sm font-semibold">
                        {documento.moneda}
                    </span>
                    {formatMoney(documento.total)}
                </p>
            </div>

            <dl className="space-y-2.5 text-sm">
                {amounts.map((amount) => (
                    <div key={amount.label} className="flex justify-between gap-4">
                        <dt className="text-text-muted">{amount.label}</dt>
                        <dd className="font-semibold tabular-nums text-text-main">
                            {formatMoney(amount.value)}
                        </dd>
                    </div>
                ))}
            </dl>

            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border-ui pt-5">
                {fields.map((field) => (
                    <div
                        key={field.label}
                        className={cn('min-w-0 space-y-1', field.wide && 'col-span-2')}
                    >
                        <dt className="text-xs text-text-muted">{field.label}</dt>
                        <dd
                            className={cn(
                                'wrap-anywhere text-sm font-semibold text-text-main',
                                field.mono && 'font-mono font-medium',
                            )}
                        >
                            <EmptyValue valor={field.value} />
                        </dd>
                    </div>
                ))}
            </dl>
        </aside>
    )
}

function StatusPill({ isVoided }: { isVoided: boolean }) {
    return (
        <span
            className={cn(
                'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold',
                isVoided
                    ? 'bg-destructive/10 text-destructive'
                    : 'bg-brand/10 text-brand',
            )}
        >
            {isVoided ? 'Anulado' : 'Vigente'}
        </span>
    )
}
