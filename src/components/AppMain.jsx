import { useState,useEffect } from "react";

export default function AppMain(){
    
    const [actors,setActors] = useState([])

    function getActors() {
        const api_url = `https://lanciweb.github.io/demo/api/actresses/`
        console.log("clicked");

        fetch(api_url)
        .then(res=>res.json())
        .then(data=>{
            setActors(data)
        })
        
    }

    useEffect(getActors)

    return(
        <main>
           <div>
                <p>
                    Signori e signore , bambini e bambine , cani e gatti 
                    con la presente vi presento la lista degli attori 
                    e delle attrici piu famose e famosi.
                </p>
           </div>
           <section>
                <div className="container d-flex">
                    <div className="row">
                        {actors.map(actor=>(
                            <div className="col" key={actor.id}>
                                <div className="card align-items-center bg-success-subtle">
                                    <h2 className="card-title text-danger">{actor.name}</h2>
                                    <img src={actor.image} alt="immagini attrici"/>
                                    <div className="card-body d-flex row align-items-center">
                                        <p className="card-text">
                                            <h2>anno di nascita</h2>  
                                            <p>{actor.birth_year}</p>
                                        </p>
                                        <p className="card-text">
                                            <h2>nazionalità</h2>  
                                            <p>{actor.nationality}</p>
                                        </p>
                                        <p className="card-text">
                                            <h2>biografia</h2>  
                                            <p>{actor.biography}</p>
                                        </p>
                                        <p className="card-text">
                                            <h2>riconoscimenti</h2>  
                                            <p>{actor.awards}</p>
                                        </p>
                                        <p className="card-text">
                                            <h2>FILM</h2>
                                            <p>{actor.most_famous_movies[0]}</p>
                                            <p>{actor.most_famous_movies[1]}</p>
                                            <p>{actor.most_famous_movies[2]}</p>
                                        </p>
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>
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