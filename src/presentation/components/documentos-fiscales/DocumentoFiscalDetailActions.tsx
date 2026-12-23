import { useState } from 'react'
import { Ban, Download } from 'lucide-react'

import { VoidDocumentoFiscalDialog } from '#/presentation/components/documentos-fiscales/VoidDocumentoFiscalDialog'
import { CustomButton } from '#/presentation/components/shared/button/CustomButton'
import { useGetDetalleDocumentoFiscal } from '#/presentation/hooks/documentos-fiscales/useGetDetalleDocumentoFiscal'

interface DocumentoFiscalDetailActionsProps {
    documentoId: number
}

export function DocumentoFiscalDetailActions({
    documentoId,
}: DocumentoFiscalDetailActionsProps) {
    const { documento } = useGetDetalleDocumentoFiscal({ documentoId })
    const [isVoidDialogOpen, setIsVoidDialogOpen] = useState(false)

    const fileUrl = documento.archivo_url
    const isVoided = documento.isActive === 0

    const handleDownload = () => {
        if (!fileUrl) return

        window.open(fileUrl, '_blank', 'noopener,noreferrer')
    }

    return (
        <div className="flex flex-wrap gap-3">
            <CustomButton
                variant="secondary"
                fullWidth={false}
                icon={<Download className="size-4" />}
                disabled={!fileUrl}
                onClick={handleDownload}
            >
                {fileUrl ? 'Descargar' : 'Sin archivo'}
            </CustomButton>

            {!isVoided && (
                <CustomButton
                    variant="secondary"
                    fullWidth={false}
                    className="text-destructive!"
                    icon={<Ban className="size-4" />}
                    onClick={() => setIsVoidDialogOpen(true)}
                >
                    Anular documento
                </CustomButton>
            )}

            <VoidDocumentoFiscalDialog
                documento={documento}
                open={isVoidDialogOpen}
                onOpenChange={setIsVoidDialogOpen}
            />
        </div>
    )
}
