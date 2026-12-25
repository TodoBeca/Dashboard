import type { KeyboardEvent } from 'react'
import { Select } from '@/components/ui'
import { PAISES, buscarPais, coincidePais } from '@/constants/paises'
import type { PaisItem } from '@/constants/paises'

type BuscadorPaisProps = {
    /** Nombre del país elegido, tal como se guarda. Vacío si no hay. */
    value?: string
    onChange: (pais: PaisItem) => void
    /** Países que no tienen que aparecer en los resultados. */
    excluir?: string[]
    name?: string
    ariaLabel?: string
}

const BuscadorPais = ({
    value,
    onChange,
    excluir = [],
    name,
    ariaLabel = 'Buscar país',
}: BuscadorPaisProps) => {
    const opciones = PAISES.filter((pais) => !excluir.includes(pais.nombre))

    // Un nombre guardado que no esté en la lista se muestra igual.
    const elegido: PaisItem | null = value
        ? (buscarPais(value) ?? { nombre: value, regiones: [], capital: '' })
        : null

    // Enter elige un país; nunca tiene que enviar el formulario.
    const evitarEnvio = (event: KeyboardEvent) => {
        if (event.key === 'Enter') {
            event.preventDefault()
        }
    }

    return (
        <div onKeyDown={evitarEnvio}>
            <Select<PaisItem>
                name={name}
                aria-label={ariaLabel}
                placeholder="Escribí para buscar un país"
                options={opciones}
                value={elegido}
                getOptionLabel={(pais) => pais.nombre}
                getOptionValue={(pais) => pais.nombre}
                filterOption={(opcion, busqueda) =>
                    coincidePais(opcion.data, busqueda)
                }
                noOptionsMessage={() => 'No se encontró ningún país'}
                onChange={(pais) => {
                    if (pais) {
                        onChange(pais)
                    }
                }}
            />
        </div>
    )
}

export default BuscadorPais
