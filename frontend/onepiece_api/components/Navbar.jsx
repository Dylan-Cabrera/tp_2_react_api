import { Link } from "react-router-dom"

export const Navbar = () => {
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
                    <Link to="/login" className="text-gray-400 hover:text-yellow-300 text-sm font-medium transition-colors flex items-center gap-1">
                        Inicar Sesión
                    </Link>
                </div>
            </div>
        </nav>
    )
}
