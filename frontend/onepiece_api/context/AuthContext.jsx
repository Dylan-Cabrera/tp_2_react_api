import { createContext, useState, useEffect, useCallback, useMemo } from "react"

// Crear el contexto de autenticación
export const AuthContext = createContext()

// Provider que envuelve la app y provee el estado de autenticación
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)       // { username } o null
    const [isLoading, setIsLoading] = useState(true) // loading inicial al verificar sesión

    // useCallback: memoriza la función para no recrearla en cada render
    // Se usa en el efecto y se pasa como dependencia estable a componentes hijos
    const verificarSesion = useCallback(async () => {
        try {
            const response = await fetch("http://localhost:3005/onepiece/verify", {
                method: "GET",
                credentials: "include",
            })

            if (response.ok) {
                const data = await response.json()
                setUser({ username: data.username })
            } else {
                setUser(null)
            }
        } catch (error) {
            console.log("Error al verificar sesión:", error)
            setUser(null)
        } finally {
            setIsLoading(false)
        }
    }, [])

    // Al montar el provider, verificar si el usuario ya tiene sesión activa (cookie)
    useEffect(() => {
        verificarSesion()
    }, [verificarSesion])

    // useCallback: memoriza login para evitar re-renders innecesarios en hijos
    const login = useCallback(async (username, password) => {
        const response = await fetch("http://localhost:3005/onepiece/login", {
            method: "POST",
            credentials: "include",
            body: JSON.stringify({ username, password }),
            headers: {
                "Content-type": "application/json",
            },
        })

        const data = await response.json()

        if (response.ok) {
            setUser({ username })
            return { success: true, message: data.msg }
        } else {
            return { success: false, message: data.msg }
        }
    }, [])

    // useCallback: memoriza logout
    const logout = useCallback(async () => {
        try {
            await fetch("http://localhost:3005/onepiece/logout", {
                method: "POST",
                credentials: "include",
            })
            setUser(null)
        } catch (error) {
            console.log("Error al cerrar sesión:", error)
        }
    }, [])

    // useMemo: memoriza el objeto value del contexto para que no se cree uno nuevo
    // en cada render del provider (evita re-renders innecesarios en consumidores)
    const contextValue = useMemo(() => ({
        user,
        isLoading,
        login,
        logout,
        isAuthenticated: !!user,
    }), [user, isLoading, login, logout])

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    )
}
