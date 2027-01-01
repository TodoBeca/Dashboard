import { useEffect, useState } from 'react'
import * as XLSX from 'xlsx'
import { Button, Card, Spinner, Switcher } from '@/components/ui'
import { getInforme, type Informe } from '@/api/api'

type Filtro = 'carrera' | 'nivel' | 'region' | 'nacionalidad'

const FILTROS: Array<[Filtro, string, string]> = [
    ['carrera', 'Quieren estudiar', 'Todas las carreras'],
    ['nivel', 'Nivel que buscan', 'Todos los niveles'],
    ['region', 'Dónde', 'Todas las regiones'],
    ['nacionalidad', 'Nacionalidad', 'Todas'],
]
const VACIOS: Record<Filtro, string> = {
    carrera: '',
    nivel: '',
    region: '',
    nacionalidad: '',
}
const DE_A = 8

const Barras = ({
    filas,
}: {
    filas: Array<{ texto: string; ancho: number; valor: string }>
}) => {
    const [todas, setTodas] = useState(false)
    return (
        <>
            {(todas ? filas : filas.slice(0, DE_A)).map((f) => (
                <div key={f.texto} className="mb-3">
                    <div className="flex justify-between gap-4 mb-1">
                        <span className="text-gray-700 dark:text-gray-200">
                            {f.texto}
                        </span>
                        <span className="font-semibold whitespace-nowrap text-gray-900 dark:text-gray-100">
                            {f.valor}
                        </span>
                    </div>
                    <div className="h-2 rounded bg-gray-100 dark:bg-gray-700">
                        <div
                            className="h-2 rounded bg-teal-600"
                            style={{ width: `${f.ancho}%` }}
                        />
                    </div>
                </div>
            ))}
            {filas.length > DE_A && (
                <button
                    type="button"
                    className="underline font-semibold"
                    onClick={() => setTodas(!todas)}
                >
                    {todas ? 'Ver menos' : `Ver los ${filas.length}`}
                </button>
            )}
        </>
    )
}

const Informes = () => {
    const [filtros, setFiltros] = useState(VACIOS)
    const [compartir, setCompartir] = useState(false)
    const [datos, setDatos] = useState<Informe | null>(null)
    const [cargando, setCargando] = useState(true)
    const [fallo, setFallo] = useState(false)

    useEffect(() => {
        let vigente = true
        setCargando(true)
        setFallo(false)
        getInforme({ ...filtros, compartir: compartir ? '1' : '' })
            .then((d) => vigente && setDatos(d))
            .catch(() => vigente && setFallo(true))
            .finally(() => vigente && setCargando(false))
        return () => {
            vigente = false
        }
    }, [filtros, compartir])

    const cantidad = (n: number | null) => {
        if (n === null) return `Menos de ${datos?.minimo}`
        return datos?.paraCompartir ? `${n} o más` : String(n)
    }

    const descargar = () => {
        if (!datos) return
        const filas: Array<Array<string | number>> = [
            ['TodoBeca®: quiénes son y qué buscan'],
            ['Fecha', datos.fecha],
            ...FILTROS.filter(([f]) => filtros[f]).map(([f, nombre]) => [
                nombre,
                filtros[f],
            ]),
            ['Personas', cantidad(datos.personas)],
            [
                datos.paraCompartir
                    ? `Cantidades y porcentajes redondeados. No se muestran grupos de menos de ${datos.minimo} personas.`
                    : 'USO INTERNO: no compartir. Incluye grupos chicos.',
            ],
        ]
        datos.temas
            .filter((t) => t.filas.length)
            .forEach((t) => {
                filas.push(
                    [],
                    [
                        t.nombre,
                        '%',
                        ...(datos.paraCompartir ? [] : ['Personas']),
                    ],
                )
                t.filas.forEach(([texto, n, p]) =>
                    filas.push([texto, p, ...(n === null ? [] : [n])]),
                )
            })
        datos.sitio
            .filter((s) => s.filas.length)
            .forEach((s) => {
                filas.push([], [s.nombre, 'Veces'])
                s.filas.forEach((f) => filas.push(f))
            })
        const hoja = XLSX.utils.aoa_to_sheet(filas)
        hoja['!cols'] = [{ wch: 52 }, { wch: 16 }, { wch: 12 }]
        const libro = XLSX.utils.book_new()
        XLSX.utils.book_append_sheet(libro, hoja, 'Informe')
        XLSX.writeFile(
            libro,
            `TodoBeca informe ${datos.fecha}${datos.paraCompartir ? '' : ' INTERNO'}.xlsx`,
        )
    }

    const bajada = (t: Informe['temas'][number]) => {
        if (t.base)
            return `${cantidad(t.base)} ${t.base === 1 ? 'respuesta' : 'respuestas'}`
        return datos?.paraCompartir
            ? `Menos de ${datos.minimo} respuestas: no alcanza para compartir.`
            : 'Todavía nadie lo contestó.'
    }

    return (
        <div>
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                    <h3>Informes</h3>
                    <p>Quiénes son y qué buscan los estudiantes de TodoBeca®.</p>
                </div>
                <Button
                    variant="solid"
                    disabled={!datos || cargando || fallo}
                    onClick={descargar}
                >
                    Descargar Excel
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 mb-5">
                {FILTROS.map(([f, nombre, todas]) => (
                    <label key={f} className="block font-semibold">
                        {nombre}
                        <select
                            className="input input-md h-11 mt-1 w-full font-normal"
                            value={filtros[f]}
                            onChange={(e) =>
                                setFiltros({ ...filtros, [f]: e.target.value })
                            }
                        >
                            <option value="">{todas}</option>
                            {datos?.opciones[f].map((o) => (
                                <option key={o}>{o}</option>
                            ))}
                        </select>
                    </label>
                ))}
            </div>

            <div className="flex items-center gap-3 mb-6">
                <Switcher
                    checked={compartir}
                    aria-label="Versión para compartir"
                    onChange={(valor) => setCompartir(!valor)}
                />
                <span>
                    <strong>Versión para compartir.</strong>{' '}
                    {compartir
                        ? 'Redondea y no muestra grupos de menos de 10 personas. Se puede mandar a universidades desde el 15 de enero de 2027.'
                        : 'Apagada: estos números son solo para uso interno.'}
                </span>
            </div>

            {fallo && (
                <p role="alert">
                    No pudimos traer el informe. Probá de nuevo en un minuto.
                </p>
            )}
            {!fallo && !datos && <Spinner size={36} />}
            {!fallo && datos && (
                <div className={cargando ? 'opacity-50' : ''}>
                    <div className="grid gap-4 md:grid-cols-2 mb-4">
                        <Card>
                            <p>Personas</p>
                            <h2>{cantidad(datos.personas)}</h2>
                        </Card>
                        <Card>
                            <p>Con los datos completos</p>
                            <h2>{cantidad(datos.completos)}</h2>
                        </Card>
                    </div>
                    <div className="grid gap-4 lg:grid-cols-2">
                        {datos.temas.map((t) => (
                            <Card key={t.id}>
                                <h5>{t.nombre}</h5>
                                <p className="mb-4">{bajada(t)}</p>
                                <Barras
                                    filas={t.filas.map(([texto, n, p]) => ({
                                        texto,
                                        ancho: p,
                                        valor:
                                            n === null
                                                ? `${p}%`
                                                : `${n} · ${p}%`,
                                    }))}
                                />
                                {t.ocultas && t.base > 0 && (
                                    <p className="mt-3">
                                        Hay grupos de menos de {datos.minimo}{' '}
                                        personas que no se muestran.
                                    </p>
                                )}
                            </Card>
                        ))}
                    </div>
                    <h4 className="mt-8">Lo que se busca en el sitio</h4>
                    <p className="mb-4">
                        Búsquedas de los últimos 90 días, con cuenta o sin ella,
                        y becas en Favoritos. Los filtros de arriba no lo
                        cambian.
                    </p>
                    <div className="grid gap-4 lg:grid-cols-3">
                        {datos.sitio.map((s) => (
                            <Card key={s.id}>
                                <h5 className="mb-4">{s.nombre}</h5>
                                {!s.filas.length && (
                                    <p>Todavía no hay datos suficientes.</p>
                                )}
                                <Barras
                                    filas={s.filas.map(([texto, n]) => ({
                                        texto,
                                        ancho: (n / s.filas[0][1]) * 100,
                                        valor: String(n),
                                    }))}
                                />
                            </Card>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

export default Informes
