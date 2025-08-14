import React from "react";
import {Pokemon} from "../types";

interface PokemonDetailProps {
    pokemon: Pokemon;
    onBack: () => void;
}

const PokemonDetail: React.FC<PokemonDetailProps> = ({pokemon, onBack}) => {
    return(
        <div className="p-4">
            <button 
            className="mb-4 px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
            onClick={onBack}>
             Volver
            </button>
        
        <h2 className="text-2xl font-bold capitalize">{pokemon.name}</h2>
        <p className="text-gray-500">#{pokemon.id}</p>

        <div className="flex gap-4 mt-4">
            <img src={pokemon.sprites.front_default} alt={pokemon.name}/>
            <img src={pokemon.sprites.back_default} alt={pokemon.name}/>
        </div>

        <p className="mt-4">Peso: {pokemon.weight}</p>

        <h3 className="mt-4 font-semibold">Tipos:</h3>
        <ul className="list-disc pl-5">
            {pokemon.types.map((t,index)=> (
                <li key={index}>{t.type.name}</li>
            ))}
        </ul>

        <h3 className="mt-4 font-semibold">Movimientos:</h3>
        <ul className="list-disc pl-5">
            {pokemon.moves.slice(0, 5).map((m, index) =>(
                <li key={index}>{m.move.name}</li>
            ))}
        </ul>
        </div>
    );
};

export default PokemonDetail;