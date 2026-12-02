import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PokemonModal } from './PokemonModal';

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
          genera: [{ genus: 'Pokémon Ratón', language: { name: 'es' } }],
          names: [{ name: 'Pikachu', language: { name: 'ja-Hrkt' } }],
          color: { name: 'yellow' },
          shape: { name: 'quadruped' },
          evolves_from_species: { name: 'pichu' },
          types: [{ type: { name: 'electric' } }],
          weight: 60,
          height: 4,
          moves: [{ move: { name: 'thunderbolt' } }],
          abilities: [{ ability: { name: 'static' } }],
          flavor_text_entries: [
            { flavor_text: ' Primer texto ', language: { name: 'es' } },
            { flavor_text: 'Primer texto', language: { name: 'es' } },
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
