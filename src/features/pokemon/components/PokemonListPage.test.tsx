import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PokemonListPage } from './PokemonListPage';

const { detailAction, richDetailAction } = vi.hoisted(() => ({
  detailAction: vi.fn(),
  richDetailAction: vi.fn(),
}));

vi.mock('@features/pokemon/actions/pokemon.actions', () => ({
  getPokemonDetailAction: detailAction,
  getPokemonRichDetailAction: richDetailAction,
}));

vi.mock('@/components/ui', () => ({
  Header: () => <header>Pokedex Header</header>,
  Pagination: () => <nav>Pagination</nav>,
}));

describe('PokemonListPage', () => {
  beforeEach(() => {
    detailAction.mockReset();
    richDetailAction.mockReset();
  });

  it('renders global Pokémon and merges detail responses', async () => {
    detailAction.mockResolvedValue({ id: 25, name: 'pikachu' });
    richDetailAction.mockResolvedValue({ is_legendary: false });

    render(
      <PokemonListPage
        pokemonResponse={{
          count: 1,
          next: null,
          previous: null,
          results: [{ name: 'pikachu', url: '/pokemon/25/' }],
        }}
        currentPage={1}
        totalPages={1}
        regionsResponse={[]}
        pokemonByRegionResponse={null}
        selectedRegion=""
      />,
    );

    expect(screen.getByRole('heading', { name: 'Pikachu' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Ver detalle' }));

    await waitFor(() => {
      expect(detailAction).toHaveBeenCalledWith('25');
      expect(richDetailAction).toHaveBeenCalledWith('25');
    });
  });

  it('renders regional Pokémon entries', () => {
    render(
      <PokemonListPage
        pokemonResponse={null}
        currentPage={1}
        totalPages={1}
        regionsResponse={[]}
        pokemonByRegionResponse={[
          { pokemon_species: { name: 'rattata', url: '/pokemon-species/19/' } },
        ]}
        selectedRegion="kanto"
      />,
    );

    expect(screen.getByRole('heading', { name: 'Rattata' })).toBeInTheDocument();
  });
});
