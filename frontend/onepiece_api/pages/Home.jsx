import { Loading } from "../components/Loading"
import { useFetch } from "../hooks/useFetch"

export const Home = () => {
    const { data, fetchData, isLoading } = useFetch(`
        query {
            characters {
                results {
                englishName
                avatarSrc
                description
                }
            }
        }`)

    const personajes = data?.data?.characters?.results
    return (
        <>
            {isLoading ? (<Loading />) :
                personajes?.map((p, i) => (
                    <div key={i}>
                        <img src={p.avatarSrc} alt={p.englishName} />
                        <p>{p.englishName}</p>
                        <p>{p.description}</p>
                    </div>
                ))
            }
        </>
    )
}
