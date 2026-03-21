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
           <div className="container text-center fw-bold p-5">
                <h1 className="text-warning">WONDERFOUL ACTORS</h1>
                <p>
                    Signori e signore , bambini e bambine , cani e gatti 
                    con la presente vi presento la lista degli attori 
                    e delle attrici piu famose e famosi.
                </p>
           </div>
           <section>
                <div className="container text-center ">
                    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-5">
                        {actors.map(actor=>(
                            <div className="col" key={actor.id}>
                                <div className="card align-items-center bg-success-subtle">
                                    <h2 className="card-title">{actor.name}</h2>
                                    <img src={actor.image} alt="immagini attrici"/>
                                    <div className="card-body fw-bold">
                                        <p className="card-text">  
                                            <p>{actor.birth_year} {actor.nationality}</p>
                                        </p>
                                        <p className="card-text">
                                            <h2>Biografia</h2>  
                                            <p>{actor.biography}</p>
                                        </p>
                                        <p className="card-text text-warning">
                                            <h2>Riconoscimenti</h2>  
                                            <p>{actor.awards[0]} , {actor.awards[1]}</p>
                                        </p>
                                        <p className="card-text text-danger">
                                            <h2>Film</h2>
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