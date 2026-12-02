import type { NamedAPIResource, PaginatedResponse } from '@/types/api.types';
import type {
  Pokemon,
  PokemonByRegionResponse,
  PokemonDetail,
  PokemonSpeciesDetail,
} from '@features/pokemon/types/pokemon.types';

export const getPokemonList = async (
  limit = 20,
  offset = 0,
): Promise<PaginatedResponse<Pokemon>> => {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`,
    {
      next: { revalidate: 3600 },
    }
  );

  if (!response.ok) {
    throw new Error('Error fetching Pokémon');
  }

  return response.json();
};

export const pokemonDetail = async (id: string): Promise<PokemonDetail> => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error('Error fetching Pokémon detail');
  }

  return response.json();
};

export const getPokemonRichDetail = async (id: string): Promise<PokemonSpeciesDetail> => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error('Error fetching Pokémon rich detail');
  }

  return response.json();
};

export const getRegionsList = async (): Promise<
  PaginatedResponse<NamedAPIResource>
> => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokedex/`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error('Error fetching Pokémon regions');
  }

  return response.json();
};


export const getPokemonByRegion = async (
  name: string,
): Promise<PokemonByRegionResponse> => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokedex/${name}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error('Error fetching Pokémon by region');
  }

  return response.json();
}