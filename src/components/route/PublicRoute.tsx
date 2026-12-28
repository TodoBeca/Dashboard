import { Navigate, Outlet, useSearchParams } from 'react-router-dom'
import { REDIRECT_URL_KEY } from '@/constants/app.constant'
import appConfig from '@/configs/app.config'
import useAuth from '@/utils/hooks/useAuth'

const { authenticatedEntryPath } = appConfig

const PublicRoute = () => {
    const { authenticated } = useAuth()
    const [busqueda] = useSearchParams()

    // Después de ingresar se vuelve a donde se estaba, siempre dentro del panel
    const antes = busqueda.get(REDIRECT_URL_KEY)
    const destino =
        antes && /^\/[a-z]/i.test(antes) ? antes : authenticatedEntryPath

    return authenticated ? <Navigate replace to={destino} /> : <Outlet />
}

export default PublicRoute
