import { useEffect, useState } from "react";

function CakeList() {

    type CakeType = "chocolate" | "strawberry" | "drummer";

    interface Cake {
        id: number;
        name: string;
        price: number;
        meret: number;
        fajta: CakeType;
        lactosFree: boolean;
    }
    const API = "http://localhost:3000/cakes";

    const [cakes, setCakes] = useState<Cake[]>([]);
    const [error,setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const adatlekeres = async () => {
            try {
                const response = await fetch(API);
                if (!response.ok) {
                    throw new Error("rósz lekérés")
                }
                const data: Cake[] = await response.json();
                setCakes(data);
            } catch (error) {
                setError(error instanceof Error ? error.message: "Ismeretlen hiba történt");
            } finally {
                setLoading(false);
            }
        }
        adatlekeres()
    }, [])
    if (error){
        return<>
            <p>{error}</p>
        </>
    }

    if(loading){
        return <>
            <p>🐎ding...</p>
        </>
    }

    return <>
        <h2>Sütemények listája</h2>
        {
            cakes.length === 0 ? (
                <p>Nincs megjeleníthető torta</p>
            ):(
                cakes.map((cake) => (<p>{cake.name}</p>))
            )
        }
    </>
}

export default CakeList;