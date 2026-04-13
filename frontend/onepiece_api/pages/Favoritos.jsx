import { useEffect, useState } from "react"
import { Loading } from "../components/Loading"

export const Favoritos = () => {
    const [favoritos, setFavoritos] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [imagenes, setImagenes] = useState({}) // { apiId: avatarSrc }

    //obtener favoritos
    const obtenerFavoritos = async () => {
        setIsLoading(true)
        const respuesta = await fetch('http://localhost:3005/onepiece/favorite-characters',
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        )
        const datos = await respuesta.json()
        setFavoritos(datos)

        // Fetch de imagenes desde la API para cada favorito
        const imagenesMap = {}
        for (const fav of datos) {
            if (fav.apiId) {
                try {
                    const res = await fetch('/api/graphql', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            query: `{ character(id: ${fav.apiId}) { avatarSrc } }`
                        })
                    })
                    const data = await res.json()
                    if (data?.data?.character?.avatarSrc) {
                        imagenesMap[fav.apiId] = data.data.character.avatarSrc
                    }
                } catch (error) {
                    console.log(`Error al obtener imagen para ${fav.name}:`, error)
                }
            }
        }
        setImagenes(imagenesMap)
        setIsLoading(false)
    }

    //eliminar
    const deleteFavoriteCharacters = async (id) => {
        await fetch(`http://localhost:3005/onepiece/favorite-characters/${id}`, {
            method: 'DELETE'
        })
        setFavoritos(favoritos.filter((f) => f.id !== id))
    }

    useEffect(() => {
        obtenerFavoritos()
    }, [])


    return (
        <>
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h2 className="text-2xl font-bold mb-4">Favoritos</h2>
        </div>
        {isLoading ? (<Loading />) :
        <div className="flex flex-wrap justify-center gap-4">
                        {favoritos?.map((f) => (
                            <div key={f.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 w-64 hover:shadow-md transition">
                                <img src={imagenes[f.apiId] || f.avatarSrc} alt={f.name} className="w-full h-40  rounded-lg mb-3"/>
                                <h3 className="text-lg font-semibold text-gray-800">{f.name}</h3>
                                <p className="text-sm text-gray-500 mt-1 line-clamp-3">{f.description}</p>
                                <button onClick={() => deleteFavoriteCharacters(f.id)} className="mt-4 w-full bg-gray-900 text-white text-sm py-2 rounded-lg hover:bg-gray-700 transition">Eliminar</button>
                            </div>
                        ))
                    }
        </div>
        }
        </>
    )}

