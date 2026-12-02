'use server';

import { getPokemonRichDetail, pokemonDetail } from '@lib/http';

export const getPokemonDetailAction = async (id: string) => {
  return pokemonDetail(id);
};

export const getPokemonRichDetailAction = async (id: string) => {
  return getPokemonRichDetail(id);
};