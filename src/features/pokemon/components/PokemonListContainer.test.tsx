import { describe, expect, it, vi } from 'vitest';
import { PokemonListContainer } from './PokemonListContainer';

const { getPokemonByRegion, getPokemonList, getRegionsList } = vi.hoisted(() => ({
  getPokemonByRegion: vi.fn(),
  getPokemonList: vi.fn(),
  getRegionsList: vi.fn(),
}));

vi.mock('@lib/http', () => ({
  getPokemonByRegion,
  getPokemonList,
  getRegionsList,
}));

vi.mock('./PokemonListPage', () => ({
  PokemonListPage: () => null,
}));

describe('PokemonListContainer', () => {
  it('loads the global list and calculates pagination', async () => {
    getRegionsList.mockResolvedValue({ results: [{ name: 'kanto' }] });
    getPokemonList.mockResolvedValue({ count: 45, results: [{ name: 'bulbasaur' }] });

    const element = await PokemonListContainer({
      searchParams: Promise.resolve({ page: '2' }),
    });

    expect(getPokemonList).toHaveBeenCalledWith(20, 20);
    expect(element.props).toMatchObject({
      currentPage: 2,
      totalPages: 3,
      offset: 20,
      regionsResponse: [{ name: 'kanto' }],
    });
  });

  it('loads a region and slices its Pokémon entries', async () => {
    getRegionsList.mockResolvedValue({ results: [] });
    getPokemonByRegion.mockResolvedValue({
      pokemon_entries: [
        { pokemon_species: { name: 'one', url: '/1/' } },
        { pokemon_species: { name: 'two', url: '/2/' } },
      ],
    });

    const element = await PokemonListContainer({
      searchParams: Promise.resolve({ page: '1', region: 'kanto' }),
    });

    expect(getPokemonByRegion).toHaveBeenCalledWith('kanto');
    expect(element.props.pokemonByRegionResponse).toHaveLength(2);
    expect(element.props.selectedRegion).toBe('kanto');
  });
});
