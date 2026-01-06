import { Api } from "../lib/axios";
import { Pokemon, PokemonListResponse } from "../types/pokemon";

export const fetchPokemonByNameOrNumber = async (name: string) => {
  try {
    const response = await Api.get<Pokemon>(`${name}/`);
    return response.data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const fetchPokemonList = async (url: string) => {
  try {
    const response = await Api.get<PokemonListResponse>(url);
    
    return response.data;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const fetchPokemonDetail = async (id: string) => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const response = await Api.get<Pokemon>(`/${id}/`);
    return response.data;
  } catch (error) {
    console.error(error);
    return null;
  }
};
