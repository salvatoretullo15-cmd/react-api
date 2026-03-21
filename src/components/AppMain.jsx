import { useState,useEffect } from "react";

export default function AppMain(){
    
    const [actors,setActors] = useState([])
    const [actresses,setActresses] = useState([])

    function getActors() {
        const api_url = `https://lanciweb.github.io/demo/api/actors/`

        fetch(api_url)
        .then(res=>res.json())
        .then(data=>{
            setActors(data)
        })

        
    }

    function getActresses() {
        const url = `https://lanciweb.github.io/demo/api/actresses/`

        fetch(url)
        .then(res=>res.json())
        .then(data=>{
            setActresses(data)
        })

        
    }

    useEffect(() => {
        getActors();
        getActresses();
    }, []);

    return(
        <main>
           <div className="container text-center fw-bold p-5">
                <h1 className="text-warning">WONDERFOUL ACTORS</h1>
                <p>
                    Signori e signore , bambini e bambine , cani e gatti 
                    con la presente vi presento la lista degli attori 
                    più famosi.
                </p>
           </div>
           <section>
                <div className="container text-center ">
                    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-5">
                        {actors.map(actor=>(
                            <div className="col" key={actor.id}>
                                <div className="card align-items-center bg-success-subtle">
                                    <div className="card-body fw-bold">
                                        <img src={actor.image} alt="immagini attrici"/>
                                        <h2 className="card-title">{actor.name}</h2>
                                        <div className="card-text">  
                                            <p>{actor.birth_year} {actor.nationality}</p>
                                        </div>
                                        <div className="card-text">
                                            <h2>Biografia</h2>  
                                            <p>{actor.biography}</p>
                                        </div>
                                        <div className="card-text text-warning">
                                            <h2>Riconoscimenti</h2>  
                                            <p>{actor.awards[0]} , {actor.awards[1]}</p>
                                        </div>
                                        <div className="card-text text-danger">
                                            <h2>Film</h2>
                                            <p>{actor.known_for[0]}</p>
                                            <p>{actor.known_for[1]}</p>
                                            <p>{actor.known_for[2]}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
           </section>
           <div className="container text-center fw-bold p-5">
                <h1 className="text-warning">WONDERFOUL ACTRESSES</h1>
                <p>
                    Signori e signore , bambini e bambine , cani e gatti 
                    con la presente vi presento la lista delle attrici piu famose.
                </p>
           </div>
           <section>
                <div className="container text-center ">
                    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-5">
                        {actresses.map(actres=>(
                            <div className="col" key={actres.id}>
                                <div className="card align-items-center bg-success-subtle">
                                    <div className="card-body fw-bold">
                                        <img src={actres.image} alt="immagini attrici"/>
                                        <h2 className="card-title">{actres.name}</h2>
                                        <div className="card-text">  
                                            <p>{actres.birth_year} {actres.nationality}</p>
                                        </div>
                                        <div className="card-text">
                                            <h2>Biografia</h2>  
                                            <p>{actres.biography}</p>
                                        </div>
                                        <div className="card-text text-warning">
                                            <h2>Riconoscimenti</h2>  
                                            <p>{actres.awards[0]} , {actres.awards[1]}</p>
                                        </div>
                                        <div className="card-text text-danger">
                                            <h2>Film</h2>
                                            <p>{actres.most_famous_movies[0]}</p>
                                            <p>{actres.most_famous_movies[1]}</p>
                                            <p>{actres.most_famous_movies[2]}</p>
                                        </div>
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