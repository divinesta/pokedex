import { PokemonCardData, PokemonListItem } from "../types/pokemon";

const BASE_URL = "https://pokeapi.co/api/v2";

export const getPokemonList = async () => {
   const response = await fetch(`${BASE_URL}/pokemon?limit=20`);
   const data = await response.json();
   
   return data.results as PokemonListItem[];
}

export const getPokemonDetails = async (url: string): Promise<PokemonCardData> => {
   const response = await fetch(url);
   const data = await response.json();
   
   return {
      id: data.id,
      name: data.name,
      image: data.sprites.other["official-artwork"].front_default,
      types: data.types.map((t: any) => t.type.name),
   };
}