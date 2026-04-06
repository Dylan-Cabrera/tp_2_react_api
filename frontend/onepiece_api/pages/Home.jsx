import { useState } from "react";
import { Loading } from "../components/Loading"
import { useFetch } from "../hooks/useFetch"
import { useCount } from "../hooks/useCount";

export const Home = () => {
    const filledStar = "★";
    const emptyStar = "☆";  

    const [count, handleIncrement, handleDecrement] = useCount(1)
    const { data, isLoading } = useFetch({query: `
        query {
            characters(page: ${count}) {
                info {
                    count
                    pages
                    next
                    prev
                }
                results {
                    englishName
                    avatarSrc
                    description
                    bounty
                }
            }
        }`, count})
        const [busqueda, setBusqueda] = useState("")

        const addFavoriteCharacters = async (p) => {
            await fetch('http://localhost:3005/onepiece/favorite-characters', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: p.englishName,
                    description: p.description,
                    avatarSrc: p.avatarSrc,
                    bounty: p.bounty
                })
            })
        };

    const todosLosPersonajes = data?.data?.characters?.results
    const personajes = busqueda
        ? todosLosPersonajes?.filter((p) =>
            p.englishName.toLowerCase().includes(busqueda.toLowerCase()))
        : todosLosPersonajes

    return (
        <>
            {isLoading ? (<Loading />) :
            <> 
            {/* buscador */}
            <div className="flex-1 max-w-md">
                    <input
                        type="text"
                        placeholder="Buscar personaje..."
                        value={busqueda}
                        onChange={(e) => setBusqueda(e.target.value)}
                        className="flex justify-center items-center w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-white
                                   placeholder-gray-500 focus:outline-none focus:border-red-500/50 transition-colors"
                    />
                </div>
                <br />
                <button onClick={() => handleDecrement(1)}>Anterior</button>
                <button onClick={() => handleIncrement(1)}>Siguiente</button>
                <br />
            <div className="flex flex-wrap gap-4">
                {personajes?.map((p, i) => (
                    <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 w-64 hover:shadow-md transition">
                        <img src={p.avatarSrc} alt={p.englishName} className="w-full h-40  rounded-lg mb-3"/>
                        <h3 className="text-lg font-semibold text-gray-800">{p.englishName}</h3>
                        <p className="text-sm text-gray-500 mt-1 line-clamp-3">{p.description}</p>
                        <button onClick={() => addFavoriteCharacters(p)} className="mt-4 w-full bg-gray-900 text-white text-sm py-2 rounded-lg hover:bg-gray-700 transition">Agregar a favoritos</button>
                    </div>
                ))}
            </div>
                </>
            }
        </>)
}
