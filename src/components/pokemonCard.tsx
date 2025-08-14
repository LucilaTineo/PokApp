import React from "react";
import {Pokemon} from "../types";

interface PokemonCardProps {
   pokemon: Pokemon;
   onSelect:(pokemon:Pokemon) => void;
}

const PokemonCard: React.FC<PokemonCardProps> = ({pokemon, onSelect}) => {
    return(
        <div className="border rounded-lg cursor-pointer hover: shadow-lg transition"
        onClick={() => onSelect(pokemon)}>
        <img src={pokemon.sprites.front_default} alt={pokemon.name} className="mx-auto"/>
        <h3 className="text-lg font-semibold text-center">{pokemon.name}</h3>
        <p className="text-center">#{pokemon.id}</p>
        </div>
    );
};

export default PokemonCard;