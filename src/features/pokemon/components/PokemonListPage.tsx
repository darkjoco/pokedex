'use client'
import { PokemonCard } from '@/features/pokemon/components/PokemonCard';
import { getPokemonDetailAction, getPokemonRichDetailAction } from '@features/pokemon/actions/pokemon.actions';
import { useState } from 'react';
import { PokemonModal } from './PokemonModal';
import { Header, Pagination } from '@/components/ui';
import type {
  PokemonListPageProps,
  PokemonModalData,
} from '@features/pokemon/types/pokemon.types';


export const PokemonListPage = (
  {
    pokemonResponse,
    currentPage,
    totalPages,
    regionsResponse,
    pokemonByRegionResponse,
    selectedRegion
  }: PokemonListPageProps) => {

  const [ selectedPokemon, setSelectedPokemon ] = useState<PokemonModalData>({});
  const [ loading, setLoading ] = useState(false);
  const [ error, setError ] = useState(false);

  const pokemonsToShow = pokemonByRegionResponse ?? pokemonResponse?.results ?? [];

  const onClickCard = async (id: string | undefined) => {
    if (!id) {
      setError(true);
      return;
    }

    setLoading(true);
    setSelectedPokemon({});

    try {
      const pokemon = await getPokemonDetailAction(id);
      const richPokemon = await getPokemonRichDetailAction(id);
      setSelectedPokemon({ ...pokemon, ...richPokemon });
    } catch (error) {
      console.error('Error fetching Pokémon detail:', error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header className="mb-4" regions={regionsResponse} selectedRegion={selectedRegion} />
      <section className="container text-center">
        {error && (
          <div className="row">
            <div className="col-12">
              <div className="alert alert-danger" role="alert">
                Error obteniendo detalle del Pokémon.
              </div>
            </div>
          </div>
        )}
        <div className="row">
          {pokemonsToShow.map((entry) => {
            const pokemon = 'pokemon_species' in entry ? entry.pokemon_species : entry;
            return (
              <PokemonCard
                className="col-12 col-md-3"
                key={pokemon.url}
                pokemon={pokemon}
                onClick={() => onClickCard(pokemon.url.split('/').filter(Boolean).pop())}
              />
            );
          })}
        </div>
      </section>
      <footer className="container-fluid text-center mt-4">
        <div className="row">
          <div className="col-12 text-center">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              selectedRegion={selectedRegion ?? ''}
            />
          </div>
        </div>
      </footer>
      <PokemonModal pokemon={selectedPokemon} loading={loading} />
    </>
  );
} 