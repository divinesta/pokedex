import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { PokemonDetail } from "../types/pokemon";

export default function PokemonDetails() {
   const { id } = useLocalSearchParams();
   const [pokemon, setPokemon] = useState<PokemonDetail | null>(null);

   useEffect(() => {
      async function loadPokemon() {
         const response = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${id}`,
         );
         const data = await response.json();
         setPokemon(data);
      }

      loadPokemon();
   }, [id]);

   if (!pokemon) {
      return (
         <View style={styles.screen}>
            <Text>Loading...</Text>
         </View>
      );
   }

   return (
      <View style={styles.screen}>
         <View style={styles.panel}>
            <Pressable onPress={() => router.back()}>
               <Text style={styles.back}>←</Text>
            </Pressable>

            <Text style={styles.name}>{pokemon.name}</Text>
            <Text style={styles.number}>{String(pokemon.id).padStart(3, "0")}</Text>

            <View style={styles.imagePanel}>
               <Image
                  source={{
                     uri: pokemon.sprites.other["official-artwork"].front_default,
                  }}
                  style={styles.image}
               />
            </View>

            <View style={styles.tabs}>
               <Text style={styles.activeTab}>Forms</Text>
               <Text style={styles.tab}>Detail</Text>
               <Text style={styles.tab}>Types</Text>
               <Text style={styles.tab}>Stats</Text>
            </View>

            <Text style={styles.sectionTitle}>Base Form</Text>

            <Text style={styles.description}>
               This Pokémon has {pokemon.types[0].type.name} as one of its types. It weighs {pokemon.weight} and has a height of {pokemon.height}.
            </Text>
         </View>
      </View>
   );
}

const styles = StyleSheet.create({
   header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
   },
   titleArea: {
      alignItems: "center",
   },
   headerSpacer: {
      width: 38,
   },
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
   back: {
      fontSize: 28,
      color: "#25264F",
   },
   name: {
      fontSize: 22,
      fontWeight: "800",
      color: "#25264F",
      textAlign: "center",
      textTransform: "capitalize",
   },
   number: {
      fontSize: 14,
      color: "#4D5270",
      textAlign: "center",
      marginTop: 2,
   },
   imagePanel: {
      height: 285,
      backgroundColor: "#BFDCDC",
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
      marginTop: 24,
   },
   image: {
      width: 230,
      height: 230,
      resizeMode: "contain",
   },
   tabs: {
      flexDirection: "row",
      gap: 18,
      marginTop: 20,
      marginBottom: 14,
   },
   activeTab: {
      fontSize: 15,
      fontWeight: "800",
      color: "#25264F",
   },
   tab: {
      fontSize: 15,
      fontWeight: "600",
      color: "#9AA0AF",
   },
   sectionTitle: {
      fontSize: 14,
      fontWeight: "800",
      color: "#25264F",
      marginBottom: 6,
   },
   description: {
      fontSize: 13,
      color: "#4D5270",
      lineHeight: 20,
   },
});
