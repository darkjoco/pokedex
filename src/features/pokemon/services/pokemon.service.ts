import 'server-only';

export const pokemonDetail = async (id: string) => {
  const response = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(id)}`,
    {
      next: { revalidate: 3600 },
    }
  );

  if (!response.ok) {
    throw new Error('Error fetching Pokémon detail');
  }

  return response.json();
};