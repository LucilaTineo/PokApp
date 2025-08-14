import axios from "axios";
import {Pokemon} from "../types"

const BASE_URL = "https://pokeapi.co";

export const fetchPokemons = async (limit: number, offset: number) => {
    const response = await axios.get(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
    return response.data.results;
};

export const fetchPokemonByNameOrId = async(nameOrId: string|number): Promise<Pokemon> => {
    const response = await axios.get(`${BASE_URL}/pokemon/${nameOrId}`);
    return response.data;
};
