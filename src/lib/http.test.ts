import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  getPokemonList,
  pokemonDetail,
  getPokemonRichDetail,
  getRegionsList,
  getPokemonByRegion,
} from './http';

const jsonResponse = (data: unknown, ok = true) => ({
  ok,
  json: vi.fn().mockResolvedValue(data),
});

describe('HTTP helpers', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('fetches a paginated Pokémon list', async () => {
    const data = { count: 1, results: [] };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse(data)));

    await expect(getPokemonList(20, 40)).resolves.toEqual(data);
    expect(fetch).toHaveBeenCalledWith(
      'https://pokeapi.co/api/v2/pokemon?limit=20&offset=40',
      { next: { revalidate: 3600 } },
    );
  });

  it('fetches detail, species, regions and region data', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({ result: true })));

    await pokemonDetail('25');
    await getPokemonRichDetail('25');
    await getRegionsList();
    await getPokemonByRegion('kanto');

    expect(fetch).toHaveBeenNthCalledWith(1, 'https://pokeapi.co/api/v2/pokemon/25', { next: { revalidate: 3600 } });
    expect(fetch).toHaveBeenNthCalledWith(2, 'https://pokeapi.co/api/v2/pokemon-species/25', { next: { revalidate: 3600 } });
    expect(fetch).toHaveBeenNthCalledWith(3, 'https://pokeapi.co/api/v2/pokedex/', { next: { revalidate: 3600 } });
    expect(fetch).toHaveBeenNthCalledWith(4, 'https://pokeapi.co/api/v2/pokedex/kanto', { next: { revalidate: 3600 } });
  });

  it.each([
    [getPokemonList, ['Error fetching Pokémon']],
    [pokemonDetail, ['1', 'Error fetching Pokémon detail']],
    [getPokemonRichDetail, ['1', 'Error fetching Pokémon rich detail']],
    [getRegionsList, ['Error fetching Pokémon regions']],
    [getPokemonByRegion, ['kanto', 'Error fetching Pokémon by region']],
  ])('throws a descriptive error', async (request, args) => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(jsonResponse({}, false)));
    await expect((request as (...values: string[]) => Promise<unknown>)(...args.slice(0, -1))).rejects.toThrow(args.at(-1));
  });
});
