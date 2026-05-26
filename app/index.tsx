import { useEffect, useState } from "react";
import { getPokemonDetails, getPokemonList } from "./lib/pokeapi";
import { PokemonCardData } from "./types/pokemon";
import { PokemonCard } from "./components/PokemonCard";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";




export default function Index() {
   
	const [search, setSearch] = useState("");
	const [pokemons, setPokemons] = useState<PokemonCardData[]>([])

   useEffect(() => {
		async function loadPokemons() {
			const list = await getPokemonList();

			const details = await Promise.all(
				list.map(async (pokemon) => getPokemonDetails(pokemon.url))
			);

			setPokemons(details);
		}

		loadPokemons();
	}, []);

	const filteredPokemons = pokemons.filter((pokemon) => {
		const number = String(pokemon.id).padStart(3, "0");
		const query = search.toLowerCase();

		return (
			pokemon.name.toLowerCase().includes(query) ||
			number.includes(query)
		)
	});

   return (
      <View style={styles.screen}>
         <View style={styles.panel}>
            <Text style={styles.title}>Pokédex</Text>
            <Text style={styles.subtitle}>Search for a Pokémon by name or using its National Pokédex number.</Text>
				<TextInput
					placeholder="Name or number"
					style={styles.search}
					value={search}
					onChangeText={setSearch}
				/>

				<FlatList
					data={filteredPokemons}
					keyExtractor={(item) => item.name}
					numColumns={2}
					renderItem={({ item }) => <PokemonCard pokemon={item} />}
					columnWrapperStyle={styles.row}
					showsVerticalScrollIndicator={false}
				/>
         </View>
      </View>
   );
}

const styles = StyleSheet.create({
   screen: {
      flex: 1,
      backgroundColor: "#DDEEEF",
      padding: 16,
      paddingTop: 32,
   },
   panel: {
      flex: 1,
      backgroundColor: "#F8FEFF",
      borderRadius: 24,
      padding: 22,
   },
   title: {
      fontSize: 32,
      fontWeight: "800",
      color: "#262750",
   },
   subtitle: {
      fontSize: 13,
      color: "#5F637D",
      marginTop: 8,
      marginBottom: 18,
      lineHeight: 20,
   },
   search: {
      height: 48,
      backgroundColor: "#EEF6F7",
      borderRadius: 10,
      paddingHorizontal: 16,
      marginBottom: 22,
   },
   row: {
      justifyContent: "space-between",
   },
});