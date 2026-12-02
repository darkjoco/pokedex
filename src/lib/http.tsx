
export const getPokemonList = async (
  limit = 20,
  offset = 0
) => {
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

export const pokemonDetail = async (id: string) => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error('Error fetching Pokémon detail');
  }

  return response.json();
};

export const getPokemonRichDetail = async (id: string) => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error('Error fetching Pokémon rich detail');
  }

  return response.json();
};

export const getRegionsList = async () => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokedex/`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error('Error fetching Pokémon regions');
  }

  return response.json();
};

export const getPokemonByRegion = async (name: string) => {
  const response = await fetch(`https://pokeapi.co/api/v2/pokedex/${name}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error('Error fetching Pokémon by region');
  }

  return response.json();
}