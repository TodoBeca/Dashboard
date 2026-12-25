import { useState } from 'react'
import { Button } from '@/components/ui'
import { REGIONES, paisesDeRegion } from '@/constants/paises'
import type { Region } from '@/constants/paises'
import BuscadorPais from './BuscadorPais'

const CHIPS_VISIBLES = 8

const textoRegion = (region: Region) =>
    region === 'Caribe' ? 'Todo el Caribe' : `Toda ${region}`

type BuscadorPaisesProps = {
    value: string[]
    onChange: (paises: string[]) => void
    name?: string
    ariaLabel?: string
}

const BuscadorPaises = ({
    value,
    onChange,
    name,
    ariaLabel,
}: BuscadorPaisesProps) => {
    const [desplegado, setDesplegado] = useState(false)

    const visibles = desplegado ? value : value.slice(0, CHIPS_VISIBLES)
    const ocultos = value.length - CHIPS_VISIBLES

    const agregar = (paises: string[]) =>
        onChange([...new Set([...value, ...paises])])

    return (
        <div data-paises={name} data-cantidad={value.length}>
            <BuscadorPais
                name={name}
                ariaLabel={ariaLabel}
                excluir={value}
                onChange={(pais) => agregar([pais.nombre])}
            />

            <div className="flex flex-wrap gap-2 mt-3">
                {REGIONES.map((region) => (
                    <Button
                        key={region}
                        type="button"
                        size="xs"
                        disabled={paisesDeRegion(region).every((pais) =>
                            value.includes(pais),
                        )}
                        onClick={() => agregar(paisesDeRegion(region))}
                    >
                        {textoRegion(region)}
                    </Button>
                ))}
            </div>

            {value.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 mt-3">
                    {visibles.map((pais) => (
                        <div
                            key={pais}
                            className="flex items-center max-w-full bg-gray-200 dark:bg-gray-600 rounded-full px-2 py-1"
                        >
                            <span>{pais}</span>
                            <button
                                type="button"
                                className="ml-2 px-1 text-red-500"
                                aria-label={`Quitar ${pais}`}
                                onClick={() =>
                                    onChange(value.filter((p) => p !== pais))
                                }
                            >
                                x
                            </button>
                        </div>
                    ))}
                    {ocultos > 0 && (
                        <Button
                            type="button"
                            size="xs"
                            variant="plain"
                            aria-expanded={desplegado}
                            onClick={() => setDesplegado(!desplegado)}
                        >
                            {desplegado ? 'Ver menos' : `+${ocultos} más`}
                        </Button>
                    )}
                    <Button
                        type="button"
                        size="xs"
                        variant="plain"
                        onClick={() => {
                            setDesplegado(false)
                            onChange([])
                        }}
                    >
                        Vaciar campo
                    </Button>
                </div>
            )}
        </div>
    )
}

export default BuscadorPaises
