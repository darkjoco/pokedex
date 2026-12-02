import {
  getPokemonByRegion,
  getPokemonList,
  getRegionsList
} from '@lib/http';

import { PokemonListPage } from './PokemonListPage';

export const PokemonListContainer = async ({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; region?: string }>;
}) => {
  const { page, region } = await searchParams;

  const currentPage = Math.max(1, Number(page) || 1);
  const items = 20;
  const offset = (currentPage - 1) * items;

  const regionsResponse = await getRegionsList();

  const pokemonResponse = !region
    ? await getPokemonList(items, offset)
    : null;

  const pokemonByRegionResponse = region
    ? await getPokemonByRegion(region)
    : null;

  const totalPages = Math.ceil(
    (
      pokemonByRegionResponse
        ? pokemonByRegionResponse.pokemon_entries.length
        : pokemonResponse?.count ?? 0
    ) / items
  );

  return (
    <PokemonListPage
      pokemonResponse={pokemonResponse}
      currentPage={currentPage}
      totalPages={totalPages}
      offset={offset}
      regionsResponse={regionsResponse.results}
      selectedRegion={region}
      pokemonByRegionResponse={
        pokemonByRegionResponse?.pokemon_entries.slice(
          offset,
          offset + items
        ) ?? null
      }
    />
  );
};