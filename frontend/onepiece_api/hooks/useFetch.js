import { useState, useEffect } from "react";


export const useFetch = ({ query, count }) => {
    const [data, setData] = useState({})
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const URL = "/api/graphql";

    const fetchData = async () => {
        try {
            setIsLoading(true)

            const response = await fetch(URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ query })
            });

            //ejemplo de query
            /*query {
            characters {
                results {
                englishName
                avatarSrc
                description
                }
            }
        }*/

            const data = await response.json();

            setData(data);
            setIsLoading(false)
            if (data) console.log(data)
        } catch (error) {
            console.log(`Error al ahcer fectch: ${error}`)
        }
    }

    useEffect(() => {
        fetchData()
    }, [count])

    return { data, isLoading, error, fetchData }
}
