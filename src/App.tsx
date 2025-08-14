import { useEffect, useState } from "react";
import { fetchPokemons, fetchPokemonByNameOrId } from "./utils/api";
import { Pokemon } from "./types";
import PokemonCard from "./components/pokemonCard";
import PokemonDetail from "./components/pokemonDetail";
import SearchBar from "./components/searchBar";
import Pagination from "./components/pagination";
const LIMIT= 20;

export default function App() {
  const [pokemons, setPokemons]= useState<Pokemon[]>([]);
  const [selectedPokemons, setSelectedPokemons] = useState <Pokemon | null > (null);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadPokemons = async () => {
      setLoading(true);
      setError("");
      try{
        const list = await fetchPokemons(LIMIT, page * LIMIT);
        const details = await Promise.all(
          list.map((p: {name:string}) => fetchPokemonByNameOrId(p.name))
        );
        setPokemons(details);
      } catch(err) {
        setError("Error al cargar Pokemon");
      }finally{
        setLoading(false);
      }
      };
      loadPokemons();
    }, [page]);


    const handleSearch = async (query:string) => {
      if(!query) {
        setPage(0);
        return;
      }
      setLoading(true);
      setError("");
      try {
        const pokemon = await fetchPokemonByNameOrId(query.toLocaleLowerCase());
        setPokemons([pokemon]);
      } catch {
        setError ("No se encontó el Pokemón que busca");
      } finally {
        setLoading(false);
      }
    };

    return(
      <div className="max-w-6xl mx-auto p-4">
        <h1 className="text-3xl font-bold text-center mb-6">Pokédex</h1>

        <SearchBar onSearch={handleSearch}/>

        {loading && <p className="text-center">Cargando...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        {!loading && !selectedPokemons && (
          <>
         <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4 mt-4">
          {pokemons.map((p) => (
            <PokemonCard
            key={p.id}
            pokemon={p}
            onSelect={setSelectedPokemons}
            />
          ))}
      </div>
      {pokemons.length > 1 && (
        <Pagination
        currentPage={page}
        onPageChange={setPage}
        />
      )}
      </>
    )}

    {selectedPokemons && (
      <PokemonDetail
      pokemon={selectedPokemons}
      onBack= {() => setSelectedPokemons(null)}
      />
    )}
    </div>
  );
}



