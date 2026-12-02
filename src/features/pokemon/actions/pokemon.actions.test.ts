import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));

const { pokemonDetail, getPokemonRichDetail } = vi.hoisted(() => ({
  pokemonDetail: vi.fn(),
  getPokemonRichDetail: vi.fn(),
}));

vi.mock('@lib/http', () => ({
  pokemonDetail,
  getPokemonRichDetail,
}));

import {
  getPokemonDetailAction,
  getPokemonRichDetailAction,
} from './pokemon.actions';

describe('Pokémon server actions', () => {
  beforeEach(() => {
    pokemonDetail.mockReset();
    getPokemonRichDetail.mockReset();
  });

  it('fetches basic Pokémon detail', async () => {
    pokemonDetail.mockResolvedValue({ id: 25 });
    await expect(getPokemonDetailAction('25')).resolves.toEqual({ id: 25 });
    expect(pokemonDetail).toHaveBeenCalledWith('25');
  });

  it('fetches rich Pokémon detail', async () => {
    getPokemonRichDetail.mockResolvedValue({ is_legendary: false });
    await expect(getPokemonRichDetailAction('25')).resolves.toEqual({ is_legendary: false });
    expect(getPokemonRichDetail).toHaveBeenCalledWith('25');
  });
});
