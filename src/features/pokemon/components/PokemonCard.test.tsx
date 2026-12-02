import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { PokemonCard } from './PokemonCard';

describe('PokemonCard', () => {
  it('renders formatted data and handles the detail action', async () => {
    const onClick = vi.fn();
    render(
      <PokemonCard
        className="col-12"
        pokemon={{ name: 'pikachu', url: 'https://pokeapi.co/api/v2/pokemon/25/' }}
        onClick={onClick}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Pikachu' })).toBeInTheDocument();
    expect(screen.getByText('N° 0025')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Ver detalle' }));
    expect(onClick).toHaveBeenCalledOnce();
  });
});
