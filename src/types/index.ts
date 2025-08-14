export interface Pokemon {
    id: number;
    name: string;
    sprites: Sprites;
    types: PokemonType[];
    weight: number;
    moves: Move[];
}

export interface PokemonType{
    type: {
        name: string;
    };
}

export interface Move {
    move: {
        name: string;
    };
}

export interface Sprites {
    front_default: string;
    back_default: string;
}