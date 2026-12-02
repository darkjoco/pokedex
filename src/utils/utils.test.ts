import { describe, expect, it } from 'vitest';
import { capitalizeFirstLetter, formatPokemonId } from './utils';

describe('utils', () => {
  it('capitalizes the first letter', () => {
    expect(capitalizeFirstLetter('pikachu')).toBe('Pikachu');
  });

  it('formats Pokémon ids with zero padding', () => {
    expect(formatPokemonId(25)).toBe('0025');
    expect(formatPokemonId(1025)).toBe('1025');
  });
});
