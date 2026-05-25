import { memo, useCallback } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"

// React.memo: evita re-renders del Navbar cuando las props no cambian
// En este caso, como no recibe props externas, memo evita re-renders
// causados por re-renders del componente padre (App) si su estado cambia
const NavbarComponent = () => {
    const { user, isAuthenticated, logout } = useAuth()
    const navigate = useNavigate()

    // useCallback: memoriza el handler de logout para no recrearlo en cada render
    const handleLogout = useCallback(async () => {
        await logout()
        navigate("/login")
    }, [logout, navigate])

    return (
        <nav className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur-md border-b border-gray-800">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
                <Link to="/" className="text-xl shrink-0">
                    <span className="text-red-500">One Piece</span>{" "}
                    <span className="text-white">Wiki</span>
                </Link>

                <div className="flex items-center gap-4 shrink-0">
                    <Link
                        to="/"
                        className="text-gray-400 hover:text-white text-sm font-medium transition-colors"
                    >
                        Home
                    </Link>
                    <Link
                        to="/favoritos"
                        className="text-gray-400 hover:text-red-400 text-sm font-medium transition-colors flex items-center gap-1"
                    >
                        Favoritos
                    </Link>

                    {isAuthenticated ? (
                        <>
                            <span className="text-yellow-300 text-sm font-medium">
                                👤 {user.username}
                            </span>
                            <button
                                onClick={handleLogout}
                                className="text-gray-400 hover:text-red-400 text-sm font-medium transition-colors"
                            >
                                Cerrar Sesión
                            </button>
                        </>
                    ) : (
                        <Link
                            to="/login"
                            className="text-gray-400 hover:text-yellow-300 text-sm font-medium transition-colors flex items-center gap-1"
                        >
                            Iniciar Sesión
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    )
}

// memo(): solo re-renderiza si las props cambian (optimización)
export const Navbar = memo(NavbarComponent)
