'use client'
import { PokemonCard } from '@/features/pokemon/components/PokemonCard';
import { useEffect, useState } from 'react';
import type { PaginatedResponse } from '@/types/api.types';
import type { Pokemon, PokemonDetail } from '@features/pokemon/types/pokemon.types';

interface PokemonListPageProps {
  pokemonResponse: PaginatedResponse<Pokemon>;
  pokemonDetail: (id: string) => Promise<PokemonDetail>;
}

export const PokemonListPage = ({ pokemonResponse, pokemonDetail }: PokemonListPageProps) => {

  const [ selectedPokemon, setSelectedPokemon ] = useState<PokemonDetail | null>(null);

  const onClickCard = async (id: string | undefined) => {
    if (!id) return;

    const pokemonDetailResponse = await pokemonDetail(id);
    setSelectedPokemon(pokemonDetailResponse);
    console.log(pokemonDetailResponse);
  };

  useEffect(() => {
    if (selectedPokemon) {
        console.log('Selected Pokémon:', selectedPokemon);
    }
  }, [selectedPokemon]);

  return (
    <section className="container text-center">
      <div className="row">
        {pokemonResponse.results.map((pokemon) => (
          <PokemonCard
            className="col-12 col-md-3"
            key={pokemon.url}
            pokemon={pokemon}
            onClick={() => onClickCard(pokemon.url.split('/').filter(Boolean).pop())}
          />
        ))}
      </div>
    </section>
  );
} 