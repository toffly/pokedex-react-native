import { Stack, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet } from "react-native";

interface Pokemon {
  sprites: {
    front_default: string;
    back_default: string;
  };
  imageBack: string;
  types: PokemonType[];
  abilibies: PokemonAbilities[];
}

interface PokemonAbilities {
  ability: {
    name: string;
    url: string;
  };
}

interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}

const colorsByType = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "■#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

const Details = () => {
  const params = useLocalSearchParams();
  const [pokemonDetails, setPokemonDetails] = useState<Pokemon | null>(null);

  async function fetchPokemons() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/" + params.name,
      );
      const data = await response.json();

      setPokemonDetails(data);
    } catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    fetchPokemons();
  }, []);

  return (
    <>
      <Stack.Screen options={{ title: params.name as string }} />
      <ScrollView contentContainerStyle={{ gap: 16, padding: 16 }}>
        {pokemonDetails && (
          <>
            <Image
              source={{ uri: pokemonDetails.sprites.front_default }}
              style={{ width: 100, height: 100 }}
            />
            <Image
              source={{ uri: pokemonDetails.sprites.back_default }}
              style={{ width: 100, height: 100 }}
            />
          </>
        )}
      </ScrollView>
    </>
  );
};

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

export default Details;
