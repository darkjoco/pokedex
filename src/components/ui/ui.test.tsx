import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Header } from './Header';
import { Pagination } from './Pagination';

describe('Header', () => {
  it('renders the all and regional links with active state', () => {
    render(
      <Header
        className="mb-4"
        regions={[{ name: 'kanto', url: 'https://pokeapi.co/api/v2/pokedex/kanto/' }]}
        selectedRegion="kanto"
      />,
    );

    expect(screen.getByRole('link', { name: 'Todos' })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: 'Kanto' })).toHaveAttribute('href', '/?page=1&region=kanto');
    expect(screen.getByRole('link', { name: 'Kanto' })).toHaveClass('bg-primary');
  });
});

describe('Pagination', () => {
  it('includes the region in both links and shows the current page', () => {
    render(<Pagination currentPage={2} totalPages={5} selectedRegion="kanto" />);

    expect(screen.getByText('Página 2 de 5')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Anterior' })).toHaveAttribute('href', '/?page=1&region=kanto');
    expect(screen.getByRole('link', { name: 'Siguiente' })).toHaveAttribute('href', '/?page=3&region=kanto');
  });

  it('creates unfiltered links and marks page boundaries', () => {
    render(<Pagination currentPage={1} totalPages={1} selectedRegion="" />);

    expect(screen.getByRole('link', { name: 'Anterior' })).toHaveClass('disabled');
    expect(screen.getByRole('link', { name: 'Siguiente' })).toHaveClass('disabled');
    expect(screen.getByRole('link', { name: 'Anterior' })).toHaveAttribute('href', '/?page=0');
  });
});
