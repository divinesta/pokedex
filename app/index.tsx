import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

interface Pokemon {
   name: string;
   image: string;
   imageBack: string;
   types: PokemonType[];
}

interface PokemonType {
   type: {
      name: string;
      url: string;
   };
}

const colorsByType = {
   grass: "#78C850",
   fire: "#F08030",
   water: "#6890F0",
   bug: "#A8B820",
   normal: "#A8A878",
   poison: "#A040A0",
};

export default function Index() {
   const [pokemons, setpokemons] = useState<Pokemon[]>([]);

   useEffect(() => {
      fetchpekmons();
   }, []);

   async function fetchpekmons() {
      try {
         const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
         const data = await response.json();

         // Fetch detailed info for each pokemon
         const detailedPokemons = await Promise.all(
            data.results.map(async (pokemon: any) => {
               const res = await fetch(pokemon.url);
               const details = await res.json();
               return {
                  name: pokemon.name,
                  image: details.sprites.front_default,
                  imageBack: details.sprites.back_default,
                  types: details.types,
               };
            }),
         );

         console.log(JSON.stringify(pokemons[0], null, 2));

         setpokemons(detailedPokemons);
      } catch (error) {
         console.log(error);
      }
   }

   return (
      <ScrollView
         contentContainerStyle={{
            gap: 16,
            padding: 16,
            borderRadius: 20,
         }}
      >
         {pokemons.map((pokemon) => (
            <View
               key={pokemon.name}
               style={{
                  // @ts-ignore
                  backgroundColor: colorsByType[pokemon.types[0].type.name] + 50,
               }}
            >
               <Text style={styles.name}>{pokemon.name}</Text>
               <Text style={styles.type}>{pokemon.types[0].type.name}</Text>
               <View
                  style={{
                     flexDirection: "row",
                  }}
               >
                  <Image source={{ uri: pokemon.image }} style={{ width: 150, height: 150 }} />
                  <Image source={{ uri: pokemon.imageBack }} style={{ width: 150, height: 150 }} />
               </View>
            </View>
         ))}
      </ScrollView>
   );
}

const styles = StyleSheet.create({
   name: {
      fontSize: 28,
      fontWeight: "bold",
      textAlign: "center",
   },
   type: {
      fontSize: 20,
      fontWeight: "bold",
      color: "gray",
      textAlign: "center",
   },
});
