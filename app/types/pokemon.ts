export type PokemonListItem = {
   name: string;
   url: string;
};

export type PokemonCardData = {
   id: number;
   name: string;
   image: string;
   types: string[];
};

export interface PokemonDetail {
   id: number;
   name: string;
   height: number;
   weight: number;
   sprites: {
      other: {
         "official-artwork": {
            front_default: string;
         };
      };
   };
   types: {
      type: {
         name: string;
      };
   }[];
}