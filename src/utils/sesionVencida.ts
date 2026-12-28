export const AVISO_SESION = 'sesionVencida'

// La tienda se carga recién acá para no crear una importación en círculo
export const sesionVencida = async () => {
    const { default: store, signOutSuccess } = await import('@/store')
    sessionStorage.setItem(AVISO_SESION, '1')
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    store.dispatch(signOutSuccess())
}
