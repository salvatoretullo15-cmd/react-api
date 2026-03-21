import { useState,useEffect } from "react";

export default function AppMain(){

    const [actors,setActors] = useState([])
    const [currentPage,setCurrentPage] = useState(1)

    function getActors(page=currentPage) {
        const api_url = `https://lanciweb.github.io/demo/api/actresses/?page=${page}`
        console.log("clicked");

        fetch(api_url)
        .then(res=>res.json())
        .then(data=>{
            setActors(data)
        })
        
    }

    useEffect(getActors,[currentPage])

    return(
        <main>
           <div>
                <p>
                    Signori e signore , bambini e bambine , cani e gatti 
                    con la presente vi presento la lista degli attori 
                    e delle attrici piu famose e famosi.
                </p>
                <button onClick={getActors}>ripristina la pagina</button>
           </div>
           <section>
                <div className="container">

                </div>
           </section>
        </main>
    )
}
/*
nome,
anno nascita,
nazionalità,
biografia,
immagine,
riconoscimenti
*/