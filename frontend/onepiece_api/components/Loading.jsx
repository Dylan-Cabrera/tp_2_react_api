

export const Loading = () => {
    const luffy = "../src/assets/images/luffyLoading.gif"
    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <img src={luffy} alt="Luffy comiendo" />
            <h2>Cargando...</h2>
        </div>
    )
}
