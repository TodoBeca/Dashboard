export const tipoBecaOptions = [
    { value: 'Doctorado', label: 'Doctorado' },
    { value: 'Maestría', label: 'Maestría' },
    { value: 'Grado', label: 'Grado' },
    { value: 'Posgrado', label: 'Posgrado' },
    { value: 'Fondos para investigación', label: 'Fondos para investigación' },
    { value: 'Estancia de investigación', label: 'Estancia de investigación' },
    { value: 'Posdoctorado', label: 'Posdoctorado' },
]

export const nivelAcademicoOptions = [
    { value: 'Secundario', label: 'Secundario' },
    { value: 'Doctorado', label: 'Doctorado' },
    { value: 'Maestría', label: 'Maestría' },
    { value: 'Grado', label: 'Grado' },
    { value: 'Posgrado', label: 'Posgrado' },
    { value: 'Posdoctorado', label: 'Posdoctorado' },
]

export const duracionUnidadOptions = [
    { value: 'años', label: 'Años' },
    { value: 'días', label: 'Días' },
    { value: 'meses', label: 'Meses' },
    { value: 'semanas', label: 'Semanas' },
].sort((a, b) => a.label.localeCompare(b.label))

export const idiomaOptions = [
    { value: 'Español', label: 'Español' },
    { value: 'Chino Mandarín', label: 'Chino Mandarín' },
    { value: 'Inglés', label: 'Inglés' },
    { value: 'Hindi', label: 'Hindi' },
    { value: 'Bengalí', label: 'Bengalí' },
    { value: 'Portugués', label: 'Portugués' },
    { value: 'Ruso', label: 'Ruso' },
    { value: 'Japonés', label: 'Japonés' },
    { value: 'Alemán', label: 'Alemán' },
    { value: 'Francés', label: 'Francés' },
    { value: 'Italiano', label: 'Italiano' },
    { value: 'Turco', label: 'Turco' },
    { value: 'Árabe', label: 'Árabe' },
    { value: 'Urdu', label: 'Urdu' },
    { value: 'Panyabí', label: 'Panyabí' },
    { value: 'Neerlandés', label: 'Neerlandés' },
    { value: 'Coreano', label: 'Coreano' },
    { value: 'Vietnamita', label: 'Vietnamita' },
    { value: 'Tamil', label: 'Tamil' },
    { value: 'Persa', label: 'Persa (Farsi)' },
].sort((a, b) => a.label.localeCompare(b.label, 'es'))

export const nivelIdiomaOptions = [
    { value: 'A1', label: 'A1 (Principiante)' },
    { value: 'A2', label: 'A2 (Elemental)' },
    { value: 'B1', label: 'B1 (Intermedio)' },
    { value: 'B2', label: 'B2 (Intermedio Alto)' },
    { value: 'C1', label: 'C1 (Avanzado)' },
    { value: 'C2', label: 'C2 (Casi Nativo)' },
]

export const areaEstudioOptions = [
    // Humanidades
    { value: 'Historia', label: 'Historia' },
    { value: 'Filosofía', label: 'Filosofía' },
    { value: 'Literatura', label: 'Literatura' },
    { value: 'Idiomas', label: 'Idiomas' },
    { value: 'Arte', label: 'Arte' },
    { value: 'Sociología', label: 'Sociología' },
    { value: 'Antropología', label: 'Antropología' },
    { value: 'Educación', label: 'Educación' },
    { value: 'Comunicación', label: 'Comunicación' },
    { value: 'Derecho', label: 'Derecho' },
    { value: 'Psicología', label: 'Psicología' },
    {
        value: 'Relaciones Internacionales',
        label: 'Relaciones Internacionales',
    },

    // Ciencia y Tecnología
    { value: 'Física', label: 'Física' },
    { value: 'Química', label: 'Química' },
    { value: 'Biología', label: 'Biología' },
    { value: 'Matemáticas', label: 'Matemáticas' },
    { value: 'Informática', label: 'Informática' },
    { value: 'Economía y Negocios', label: 'Economía y Negocios' },
    { value: 'Ingeniería', label: 'Ingeniería' },
    { value: 'Tecnología', label: 'Tecnología' },
    { value: 'Astronomía', label: 'Astronomía' },
    { value: 'Medicina', label: 'Medicina' },
    { value: 'Salud', label: 'Salud' },
    { value: 'Ciencias Ambientales', label: 'Ciencias Ambientales' },
    { value: 'Ciencias Políticas', label: 'Ciencias Políticas' },
    { value: 'Ciencias Sociales', label: 'Ciencias Sociales' },

    // Técnicas
    { value: 'Mecánica', label: 'Mecánica' },
    { value: 'Electrónica', label: 'Electrónica' },
    { value: 'Electricidad', label: 'Electricidad' },
    { value: 'Construcción', label: 'Construcción' },
    { value: 'Diseño industrial', label: 'Diseño industrial' },
    { value: 'Automatización', label: 'Automatización' },
    { value: 'Robótica', label: 'Robótica' },

    // Todas las areas
    {
        value: 'Abierto',
        label: 'Abierto',
    },
    {
        value: 'Proyectos multidisciplinarios',
        label: 'Proyectos multidisciplinarios',
    },
    {
        value: 'Intercambios o movilidad académica sin restricción disciplinaria',
        label: 'Intercambios o movilidad académica sin restricción disciplinaria',
    },
].sort((a, b) => a.label.localeCompare(b.label, 'es'))
