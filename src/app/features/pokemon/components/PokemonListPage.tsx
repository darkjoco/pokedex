'use client'
import { PokemonCard } from '@/features/pokemon/components/PokemonCard';
import { useEffect, useState } from 'react';

export const PokemonListPage = ({ pokemonResponse, pokemonDetail }: any) => {

  const [ selectedPokemon, setSelectedPokemon ] = useState(null);

  const onClickCard = async (id: string) => {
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
        {pokemonResponse && pokemonResponse.results.map((pokemon: any, index: number) => (
          <PokemonCard className="col-12 col-md-3" key={index} pokemon={pokemon} onClick={() => onClickCard(pokemon.url.split('/').filter(Boolean).pop())}/>
        ))}
      </div>
    </section>
  );
} 