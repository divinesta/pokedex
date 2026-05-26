import { StyleSheet, Image, Text, View, Pressable } from "react-native";
import { router } from "expo-router";
import { PokemonCardData } from "../types/pokemon";
import { getPokemonColor } from "../constants/pokemonColors";

type Props = {
	pokemon: PokemonCardData;
};

export function PokemonCard({ pokemon }: Props) {

	const mainType = pokemon.types[0];
	const backgroundColor = getPokemonColor(mainType);

   return (
		<Pressable
			style={[styles.card, { backgroundColor }]}
			onPress={() => router.push(`/pokemon/${pokemon.id}`)}
		>
			<Image source={{ uri: pokemon.image }} style={styles.image} />
			<Text style={styles.name}>{pokemon.name}</Text>
			<Text style={styles.number}>{String(pokemon.id).padStart(3, "0")}</Text>
		</Pressable>
	);
}

const styles = StyleSheet.create({
   card: {
      width: "48%",
      borderRadius: 14,
      padding: 14,
      alignItems: "center",
      backgroundColor: "#c7EBD8",
      marginBottom: 14,
   },
   image: {
      width: 110,
      height: 110,
      resizeMode: "contain",
   },
   name: {
      fontSize: 15,
      fontWeight: "700",
      color: "#25264F",
      textTransform: "capitalize",
   },
   number: {
      fontSize: 13,
      color: "#4D5270",
      marginTop: 2,
   },
});