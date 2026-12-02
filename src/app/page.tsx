import { Suspense } from 'react';
import { PokemonListContainer } from '@features/pokemon/components/PokemonListContainer';

export default function Home({
  searchParams,
}: {
  searchParams: Promise<{ page?: string, region?: string }>;
}) {
  return (
    <Suspense fallback={<p>Cargando Pokémon...</p>}>
      <PokemonListContainer searchParams={searchParams} />
    </Suspense>
  );
}