import s from './App.module.css'
import { useEffect, useState } from "react";

import {
    getPokemonList,
    getPokemonDetails
} from "./services/api";

function App() {


  const [pokemon, setPokemon] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [offset, setOffset] = useState(0);

  const [hasMore, setHasMore] = useState(true);


  async function loadPokemon() {

    try{
      setLoading(true);
      setError("");

      const listData = await getPokemonList(20, offset);

      const details = await Promise.all(
        listData.results.map(pokemon =>
          getPokemonDetails(pokemon.url)
        )
      );

      setPokemon(prev => [...prev, ...details]);

      setHasMore(listData.next !== null);


    } catch (error) {

        setError("Não foi possível carregar os Pokémon.");
        console.error(error);

    } finally {

      setLoading(false);

    }

  }

  useEffect(() => {

    loadPokemon();

  }, [offset]);

  return (
    <>
      <div className={s.header}>
          <h1>Baiano Dex</h1>
      </div>

      <section className={s.main}>
        <div className="inicio">
          <h1>Baiano Dex</h1>
        </div>
        <div className={s.dex}></div>
      </section>
    </>
  )
}

export default App

