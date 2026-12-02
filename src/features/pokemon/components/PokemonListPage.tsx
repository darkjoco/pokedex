'use client'
import { PokemonCard } from '@/features/pokemon/components/PokemonCard';
import { getPokemonDetailAction, getPokemonRichDetailAction } from '@features/pokemon/actions/pokemon.actions';
import { useEffect, useState } from 'react';
import { PokemonModal } from './PokemonModal';
import { Header, Pagination } from '@/components/ui';

export const PokemonListPage = ({ pokemonResponse, currentPage, totalPages, regionsResponse, pokemonByRegionResponse, selectedRegion }: any) => {

  const [ selectedPokemon, setSelectedPokemon ] = useState({});
  const [ loading, setLoading ] = useState(false);

  const onClickCard = async (id: string) => {
    setLoading(true);
    setSelectedPokemon({});

    try {
      const pokemon = await getPokemonDetailAction(id);
      const richPokemon = await getPokemonRichDetailAction(id);
      setSelectedPokemon({ ...pokemon, ...richPokemon });
    } catch (error) {
      console.error('Error fetching Pokémon detail:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedPokemon) {
      console.log('Selected Pokémon:', selectedPokemon);
    }
  }, [selectedPokemon]);

  return (
    <>
      <Header className="mb-4" regions={regionsResponse} selectedRegion={selectedRegion} />
      <section className="container text-center">
        <div className="row">
          {pokemonByRegionResponse ? (
            pokemonByRegionResponse.map((pokemon: any, index: number) => (
              <PokemonCard className="col-12 col-md-3" key={'porRegion'+index} pokemon={pokemon.pokemon_species} onClick={() => onClickCard(pokemon.pokemon_species.url.split('/').filter(Boolean).pop())}/>
            ))
          ) : (
            pokemonResponse && pokemonResponse.results.map((pokemon: any, index: number) => (
              <PokemonCard className="col-12 col-md-3 shdow" key={index} pokemon={pokemon} onClick={() => onClickCard(pokemon.url.split('/').filter(Boolean).pop())}/>
            ))
          )}
        </div>
      </section>
      <footer className="container-fluid text-center mt-4">
        <div className="row">
          <div className="col-12 text-center">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              selectedRegion={selectedRegion}
            />
          </div>
        </div>
      </footer>
      <PokemonModal pokemon={selectedPokemon} onClick={() => console.log('Modal clicked')} loading={loading} />
    </>
  );
} 