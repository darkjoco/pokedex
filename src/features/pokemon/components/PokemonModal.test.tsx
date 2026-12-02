import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PokemonModal } from './PokemonModal';

const apiResource = (name: string) => ({ name, url: `/api/${name}` });

describe('PokemonModal', () => {
  it('shows a loading state', () => {
    render(<PokemonModal pokemon={{}} loading />);
    expect(screen.getByAltText('Loading...')).toBeInTheDocument();
  });

  it('renders species, stats and deduplicated Spanish descriptions', () => {
    render(
      <PokemonModal
        pokemon={{
          id: 25,
          name: 'pikachu',
          is_legendary: true,
          genera: [{ genus: 'Pokémon Ratón', language: apiResource('es') }],
          names: [{ name: 'Pikachu', language: apiResource('ja-Hrkt') }],
          color: apiResource('yellow'),
          shape: apiResource('quadruped'),
          evolves_from_species: apiResource('pichu'),
          types: [{ type: apiResource('electric') }],
          weight: 60,
          height: 4,
          moves: [{ move: apiResource('thunderbolt') }],
          abilities: [{ ability: apiResource('static') }],
          flavor_text_entries: [
            { flavor_text: ' Primer texto ', language: apiResource('es') },
            { flavor_text: 'Primer texto', language: apiResource('es') },
          ],
        }}
        loading={false}
      />,
    );

    expect(screen.getAllByText(/Pikachu/).length).toBeGreaterThan(0);
    expect(screen.getByText('Legendario')).toBeInTheDocument();
    expect(screen.getByText(/N° 0025/)).toBeInTheDocument();
    expect(screen.getByText(/6 kg/)).toBeInTheDocument();
    expect(screen.getByText(/0.4 m/)).toBeInTheDocument();
    expect(screen.getAllByText(/Primer texto/)).toHaveLength(1);
  });
});
