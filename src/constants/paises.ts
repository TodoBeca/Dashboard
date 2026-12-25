// Lista única de países del panel: la usan los formularios de becas y de países.
// `nombre` es el texto que se guarda en la base: no cambiarlo sin migrar los datos.
// Un país puede estar en más de una región; la primera es la que va en su ficha.

export const REGIONES = [
    'América Latina',
    'Centroamérica',
    'Caribe',
    'América del Norte',
    'Europa',
    'Asia',
    'Oceanía',
    'África',
] as const

export type Region = (typeof REGIONES)[number]

export type PaisItem = {
    nombre: string
    regiones: Region[]
    capital: string
    /** Otros nombres por los que se lo puede buscar. */
    alias?: string[]
}

const LISTA: PaisItem[] = [
    // América Latina
    {
        nombre: 'Argentina',
        regiones: ['América Latina'],
        capital: 'Buenos Aires',
    },
    { nombre: 'Bolivia', regiones: ['América Latina'], capital: 'Sucre' },
    { nombre: 'Brasil', regiones: ['América Latina'], capital: 'Brasilia' },
    { nombre: 'Chile', regiones: ['América Latina'], capital: 'Santiago' },
    { nombre: 'Colombia', regiones: ['América Latina'], capital: 'Bogotá' },
    { nombre: 'Cuba', regiones: ['América Latina'], capital: 'La Habana' },
    {
        nombre: 'República Dominicana',
        regiones: ['América Latina'],
        capital: 'Santo Domingo',
    },
    { nombre: 'Ecuador', regiones: ['América Latina'], capital: 'Quito' },
    {
        nombre: 'México',
        regiones: ['América Latina'],
        capital: 'Ciudad de México',
    },
    { nombre: 'Paraguay', regiones: ['América Latina'], capital: 'Asunción' },
    { nombre: 'Perú', regiones: ['América Latina'], capital: 'Lima' },
    { nombre: 'Uruguay', regiones: ['América Latina'], capital: 'Montevideo' },
    { nombre: 'Venezuela', regiones: ['América Latina'], capital: 'Caracas' },
    // Centroamérica
    { nombre: 'Costa Rica', regiones: ['Centroamérica'], capital: 'San José' },
    {
        nombre: 'El Salvador',
        regiones: ['Centroamérica'],
        capital: 'San Salvador',
    },
    {
        nombre: 'Guatemala',
        regiones: ['Centroamérica'],
        capital: 'Ciudad de Guatemala',
    },
    { nombre: 'Honduras', regiones: ['Centroamérica'], capital: 'Tegucigalpa' },
    { nombre: 'Nicaragua', regiones: ['Centroamérica'], capital: 'Managua' },
    {
        nombre: 'Panamá',
        regiones: ['Centroamérica'],
        capital: 'Ciudad de Panamá',
    },
    { nombre: 'Belice', regiones: ['Centroamérica'], capital: 'Belmopán' },
    // Caribe
    {
        nombre: 'Antigua y Barbuda',
        regiones: ['Caribe'],
        capital: "Saint John's",
    },
    { nombre: 'Bahamas', regiones: ['Caribe'], capital: 'Nasáu' },
    { nombre: 'Barbados', regiones: ['Caribe'], capital: 'Bridgetown' },
    { nombre: 'Dominica', regiones: ['Caribe'], capital: 'Roseau' },
    { nombre: 'Granada', regiones: ['Caribe'], capital: "Saint George's" },
    { nombre: 'Haití', regiones: ['Caribe'], capital: 'Puerto Príncipe' },
    { nombre: 'Jamaica', regiones: ['Caribe'], capital: 'Kingston' },
    {
        nombre: 'San Cristóbal y Nieves',
        regiones: ['Caribe'],
        capital: 'Basseterre',
    },
    { nombre: 'Santa Lucía', regiones: ['Caribe'], capital: 'Castries' },
    {
        nombre: 'San Vicente y las Granadinas',
        regiones: ['Caribe'],
        capital: 'Kingstown',
    },
    {
        nombre: 'Trinidad y Tobago',
        regiones: ['Caribe'],
        capital: 'Puerto España',
    },
    // América del Norte
    { nombre: 'Canadá', regiones: ['América del Norte'], capital: 'Ottawa' },
    {
        nombre: 'Estados Unidos',
        regiones: ['América del Norte'],
        capital: 'Washington D.C.',
    },
    // Europa
    { nombre: 'Albania', regiones: ['Europa'], capital: 'Tirana' },
    { nombre: 'Andorra', regiones: ['Europa'], capital: 'Andorra la Vieja' },
    { nombre: 'Armenia', regiones: ['Europa', 'Asia'], capital: 'Ereván' },
    { nombre: 'Austria', regiones: ['Europa'], capital: 'Viena' },
    { nombre: 'Azerbaiyán', regiones: ['Europa', 'Asia'], capital: 'Bakú' },
    { nombre: 'Bielorrusia', regiones: ['Europa'], capital: 'Minsk' },
    { nombre: 'Bélgica', regiones: ['Europa'], capital: 'Bruselas' },
    {
        nombre: 'Bosnia y Herzegovina',
        regiones: ['Europa'],
        capital: 'Sarajevo',
    },
    { nombre: 'Bulgaria', regiones: ['Europa'], capital: 'Sofía' },
    { nombre: 'Croacia', regiones: ['Europa'], capital: 'Zagreb' },
    { nombre: 'Chipre', regiones: ['Europa', 'Asia'], capital: 'Nicosia' },
    { nombre: 'República Checa', regiones: ['Europa'], capital: 'Praga' },
    { nombre: 'Dinamarca', regiones: ['Europa'], capital: 'Copenhague' },
    { nombre: 'Estonia', regiones: ['Europa'], capital: 'Tallin' },
    { nombre: 'Finlandia', regiones: ['Europa'], capital: 'Helsinki' },
    { nombre: 'Francia', regiones: ['Europa'], capital: 'París' },
    { nombre: 'Georgia', regiones: ['Europa', 'Asia'], capital: 'Tiflis' },
    { nombre: 'Alemania', regiones: ['Europa'], capital: 'Berlín' },
    { nombre: 'Grecia', regiones: ['Europa'], capital: 'Atenas' },
    { nombre: 'Hungría', regiones: ['Europa'], capital: 'Budapest' },
    { nombre: 'Islandia', regiones: ['Europa'], capital: 'Reikiavik' },
    { nombre: 'Irlanda', regiones: ['Europa'], capital: 'Dublín' },
    { nombre: 'Italia', regiones: ['Europa'], capital: 'Roma' },
    {
        nombre: 'Kazajistán',
        regiones: ['Europa', 'Asia'],
        capital: 'Nursultán',
    },
    { nombre: 'Kosovo', regiones: ['Europa'], capital: 'Pristina' },
    { nombre: 'Letonia', regiones: ['Europa'], capital: 'Riga' },
    { nombre: 'Liechtenstein', regiones: ['Europa'], capital: 'Vaduz' },
    { nombre: 'Lituania', regiones: ['Europa'], capital: 'Vilna' },
    { nombre: 'Luxemburgo', regiones: ['Europa'], capital: 'Luxemburgo' },
    { nombre: 'Malta', regiones: ['Europa'], capital: 'La Valeta' },
    { nombre: 'Moldavia', regiones: ['Europa'], capital: 'Chisináu' },
    { nombre: 'Mónaco', regiones: ['Europa'], capital: 'Mónaco' },
    { nombre: 'Montenegro', regiones: ['Europa'], capital: 'Podgorica' },
    { nombre: 'Países Bajos', regiones: ['Europa'], capital: 'Ámsterdam' },
    { nombre: 'Macedonia del Norte', regiones: ['Europa'], capital: 'Skopie' },
    { nombre: 'Noruega', regiones: ['Europa'], capital: 'Oslo' },
    { nombre: 'Polonia', regiones: ['Europa'], capital: 'Varsovia' },
    { nombre: 'Portugal', regiones: ['Europa'], capital: 'Lisboa' },
    { nombre: 'Rumania', regiones: ['Europa'], capital: 'Bucarest' },
    { nombre: 'Rusia', regiones: ['Europa'], capital: 'Moscú' },
    { nombre: 'San Marino', regiones: ['Europa'], capital: 'San Marino' },
    { nombre: 'Serbia', regiones: ['Europa'], capital: 'Belgrado' },
    { nombre: 'Eslovaquia', regiones: ['Europa'], capital: 'Bratislava' },
    { nombre: 'Eslovenia', regiones: ['Europa'], capital: 'Liubliana' },
    { nombre: 'España', regiones: ['Europa'], capital: 'Madrid' },
    { nombre: 'Suecia', regiones: ['Europa'], capital: 'Estocolmo' },
    { nombre: 'Suiza', regiones: ['Europa'], capital: 'Berna' },
    { nombre: 'Turquía', regiones: ['Europa'], capital: 'Ankara' },
    { nombre: 'Ucrania', regiones: ['Europa'], capital: 'Kiev' },
    { nombre: 'Reino Unido', regiones: ['Europa'], capital: 'Londres' },
    {
        nombre: 'Ciudad del Vaticano',
        regiones: ['Europa'],
        capital: 'Ciudad del Vaticano',
    },
    // Asia
    { nombre: 'Afganistán', regiones: ['Asia'], capital: 'Kabul' },
    { nombre: 'Arabia Saudita', regiones: ['Asia'], capital: 'Riad' },
    { nombre: 'Bahrein', regiones: ['Asia'], capital: 'Manama' },
    { nombre: 'Bangladés', regiones: ['Asia'], capital: 'Daca' },
    {
        nombre: 'Birmania',
        regiones: ['Asia'],
        capital: 'Naipyidó',
        alias: ['Myanmar'],
    },
    { nombre: 'Brunei', regiones: ['Asia'], capital: 'Bandar Seri Begawan' },
    { nombre: 'Camboya', regiones: ['Asia'], capital: 'Nom Pen' },
    { nombre: 'China', regiones: ['Asia'], capital: 'Pekín' },
    { nombre: 'Corea del Norte', regiones: ['Asia'], capital: 'Pionyang' },
    { nombre: 'Corea del Sur', regiones: ['Asia'], capital: 'Seúl' },
    {
        nombre: 'Emiratos Árabes Unidos',
        regiones: ['Asia'],
        capital: 'Abu Dabi',
    },
    { nombre: 'Filipinas', regiones: ['Asia'], capital: 'Manila' },
    { nombre: 'India', regiones: ['Asia'], capital: 'Nueva Delhi' },
    { nombre: 'Indonesia', regiones: ['Asia'], capital: 'Yakarta' },
    { nombre: 'Irán', regiones: ['Asia'], capital: 'Teherán' },
    { nombre: 'Irak', regiones: ['Asia'], capital: 'Bagdad' },
    { nombre: 'Israel', regiones: ['Asia'], capital: 'Jerusalén' },
    { nombre: 'Japón', regiones: ['Asia'], capital: 'Tokio' },
    { nombre: 'Jordania', regiones: ['Asia'], capital: 'Amán' },
    { nombre: 'Kirguistán', regiones: ['Asia'], capital: 'Biskek' },
    { nombre: 'Kuwait', regiones: ['Asia'], capital: 'Ciudad de Kuwait' },
    { nombre: 'Laos', regiones: ['Asia'], capital: 'Vientián' },
    { nombre: 'Líbano', regiones: ['Asia'], capital: 'Beirut' },
    { nombre: 'Malasia', regiones: ['Asia'], capital: 'Kuala Lumpur' },
    { nombre: 'Maldivas', regiones: ['Asia'], capital: 'Malé' },
    { nombre: 'Mongolia', regiones: ['Asia'], capital: 'Ulán Bator' },
    { nombre: 'Nepal', regiones: ['Asia'], capital: 'Katmandú' },
    { nombre: 'Omán', regiones: ['Asia'], capital: 'Mascate' },
    { nombre: 'Pakistán', regiones: ['Asia'], capital: 'Islamabad' },
    { nombre: 'Qatar', regiones: ['Asia'], capital: 'Doha' },
    { nombre: 'Singapur', regiones: ['Asia'], capital: 'Singapur' },
    { nombre: 'Siria', regiones: ['Asia'], capital: 'Damasco' },
    { nombre: 'Tailandia', regiones: ['Asia'], capital: 'Bangkok' },
    { nombre: 'Taiwan', regiones: ['Asia'], capital: 'Taipéi' },
    { nombre: 'Tayikistán', regiones: ['Asia'], capital: 'Dusambé' },
    { nombre: 'Turkmenistán', regiones: ['Asia'], capital: 'Asjabad' },
    { nombre: 'Uzbekistán', regiones: ['Asia'], capital: 'Taskent' },
    { nombre: 'Vietnam', regiones: ['Asia'], capital: 'Hanói' },
    { nombre: 'Yemen', regiones: ['Asia'], capital: 'Saná' },
    // Oceanía
    { nombre: 'Australia', regiones: ['Oceanía'], capital: 'Canberra' },
    { nombre: 'Nueva Zelanda', regiones: ['Oceanía'], capital: 'Wellington' },
    { nombre: 'Fiyi', regiones: ['Oceanía'], capital: 'Suva' },
    {
        nombre: 'Papúa Nueva Guinea',
        regiones: ['Oceanía'],
        capital: 'Puerto Moresby',
    },
    { nombre: 'Samoa', regiones: ['Oceanía'], capital: 'Apia' },
    { nombre: 'Islas Salomón', regiones: ['Oceanía'], capital: 'Honiara' },
    { nombre: 'Vanuatu', regiones: ['Oceanía'], capital: 'Port Vila' },
    { nombre: 'Micronesia', regiones: ['Oceanía'], capital: 'Palikir' },
    { nombre: 'Tonga', regiones: ['Oceanía'], capital: 'Nukualofa' },
    { nombre: 'Kiribati', regiones: ['Oceanía'], capital: 'Tarawa Sur' },
    { nombre: 'Tuvalu', regiones: ['Oceanía'], capital: 'Funafuti' },
    { nombre: 'Nauru', regiones: ['Oceanía'], capital: 'Yaren' },
    { nombre: 'Palau', regiones: ['Oceanía'], capital: 'Ngerulmud' },
    {
        nombre: 'Estados Federados de Micronesia',
        regiones: ['Oceanía'],
        capital: 'Palikir',
    },
    // África
    { nombre: 'Argelia', regiones: ['África'], capital: 'Argel' },
    { nombre: 'Angola', regiones: ['África'], capital: 'Luanda' },
    { nombre: 'Benín', regiones: ['África'], capital: 'Porto Novo' },
    { nombre: 'Botsuana', regiones: ['África'], capital: 'Gaborone' },
    { nombre: 'Burkina Faso', regiones: ['África'], capital: 'Uagadugú' },
    { nombre: 'Burundi', regiones: ['África'], capital: 'Buyumbura' },
    { nombre: 'Cabo Verde', regiones: ['África'], capital: 'Praia' },
    { nombre: 'Camerún', regiones: ['África'], capital: 'Yaundé' },
    {
        nombre: 'República Centroafricana',
        regiones: ['África'],
        capital: 'Bangui',
    },
    { nombre: 'Chad', regiones: ['África'], capital: 'Yamena' },
    { nombre: 'Comoras', regiones: ['África'], capital: 'Moroni' },
    {
        nombre: 'República del Congo',
        regiones: ['África'],
        capital: 'Brazzaville',
    },
    {
        nombre: 'República Democrática del Congo',
        regiones: ['África'],
        capital: 'Kinsasa',
    },
    { nombre: 'Costa de Marfil', regiones: ['África'], capital: 'Yamusukro' },
    { nombre: 'Djibouti', regiones: ['África'], capital: 'Yibuti' },
    { nombre: 'Egipto', regiones: ['África'], capital: 'El Cairo' },
    { nombre: 'Guinea Ecuatorial', regiones: ['África'], capital: 'Malabo' },
    { nombre: 'Eritrea', regiones: ['África'], capital: 'Asmara' },
    { nombre: 'Eswatini', regiones: ['África'], capital: 'Mbabane' },
    { nombre: 'Etiopía', regiones: ['África'], capital: 'Adís Abeba' },
    { nombre: 'Gabón', regiones: ['África'], capital: 'Libreville' },
    { nombre: 'Gambia', regiones: ['África'], capital: 'Banjul' },
    { nombre: 'Ghana', regiones: ['África'], capital: 'Acra' },
    { nombre: 'Guinea', regiones: ['África'], capital: 'Conakri' },
    { nombre: 'Kenia', regiones: ['África'], capital: 'Nairobi' },
    { nombre: 'Lesoto', regiones: ['África'], capital: 'Maseru' },
    { nombre: 'Liberia', regiones: ['África'], capital: 'Monrovia' },
    { nombre: 'Libia', regiones: ['África'], capital: 'Trípoli' },
    { nombre: 'Madagascar', regiones: ['África'], capital: 'Antananarivo' },
    { nombre: 'Malawi', regiones: ['África'], capital: 'Lilongüe' },
    { nombre: 'Malí', regiones: ['África'], capital: 'Bamako' },
    { nombre: 'Mauritania', regiones: ['África'], capital: 'Nuakchot' },
    { nombre: 'Mauricio', regiones: ['África'], capital: 'Port Louis' },
    { nombre: 'Marruecos', regiones: ['África'], capital: 'Rabat' },
    { nombre: 'Mozambique', regiones: ['África'], capital: 'Maputo' },
    { nombre: 'Namibia', regiones: ['África'], capital: 'Windhoek' },
    { nombre: 'Níger', regiones: ['África'], capital: 'Niamey' },
    { nombre: 'Nigeria', regiones: ['África'], capital: 'Abuya' },
    { nombre: 'Ruanda', regiones: ['África'], capital: 'Kigali' },
    {
        nombre: 'Santo Tomé y Príncipe',
        regiones: ['África'],
        capital: 'Santo Tomé',
    },
    { nombre: 'Senegal', regiones: ['África'], capital: 'Dakar' },
    { nombre: 'Seychelles', regiones: ['África'], capital: 'Victoria' },
    { nombre: 'Sierra Leona', regiones: ['África'], capital: 'Freetown' },
    { nombre: 'Somalia', regiones: ['África'], capital: 'Mogadiscio' },
    { nombre: 'Sudáfrica', regiones: ['África'], capital: 'Pretoria' },
    { nombre: 'Sudán', regiones: ['África'], capital: 'Jartum' },
    { nombre: 'Tanzania', regiones: ['África'], capital: 'Dodoma' },
    { nombre: 'Togo', regiones: ['África'], capital: 'Lomé' },
    { nombre: 'Túnez', regiones: ['África'], capital: 'Túnez' },
    { nombre: 'Uganda', regiones: ['África'], capital: 'Kampala' },
    { nombre: 'Zambia', regiones: ['África'], capital: 'Lusaka' },
    { nombre: 'Zimbabue', regiones: ['África'], capital: 'Harare' },
]

export const PAISES: PaisItem[] = [...LISTA].sort((a, b) =>
    a.nombre.localeCompare(b.nombre, 'es', { sensitivity: 'base' }),
)

const POR_NOMBRE = new Map(LISTA.map((pais) => [pais.nombre, pais]))

export const buscarPais = (nombre?: string) =>
    nombre ? POR_NOMBRE.get(nombre) : undefined

export const paisesDeRegion = (region: Region) =>
    LISTA.filter((pais) => pais.regiones.includes(region)).map(
        (pais) => pais.nombre,
    )

export const regionesDePaises = (nombres: string[]): string[] => [
    ...new Set(nombres.flatMap((nombre) => buscarPais(nombre)?.regiones ?? [])),
]

/** Minúsculas y sin tildes, para comparar lo que se escribe. */
export const normalizar = (texto: string) =>
    texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()

export const coincidePais = (pais: PaisItem, busqueda: string) => {
    const buscado = normalizar(busqueda)
    return [pais.nombre, ...(pais.alias ?? [])].some((texto) =>
        normalizar(texto).includes(buscado),
    )
}
