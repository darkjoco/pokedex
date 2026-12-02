import type { NamedAPIResource, PaginatedResponse } from '@/types/api.types';

export interface PokemonCardProps {
  className?: string;
  pokemon: Pokemon;
  onClick: () => void;
}

export type Pokemon = NamedAPIResource;

export interface PokemonListEntry {
  pokemon_species: Pokemon;
}

export interface PokemonTypeEntry {
  type: NamedAPIResource;
}

export interface PokemonMoveEntry {
  move: NamedAPIResource;
}

export interface PokemonAbilityEntry {
  ability: NamedAPIResource;
}

export interface PokemonDetail {
  id: number;
  name: string;
  types: PokemonTypeEntry[];
  weight: number;
  height: number;
  moves: PokemonMoveEntry[];
  abilities: PokemonAbilityEntry[];
}

export interface LocalizedName {
  name: string;
  language: NamedAPIResource;
}

export interface PokemonGenus {
  genus: string;
  language: NamedAPIResource;
}

export interface PokemonFlavorText {
  flavor_text: string;
  language: NamedAPIResource;
}

export interface PokemonSpeciesDetail {
  names: LocalizedName[];
  color: NamedAPIResource | null;
  shape: NamedAPIResource | null;
  evolves_from_species: NamedAPIResource | null;
  genera: PokemonGenus[];
  is_legendary: boolean;
  flavor_text_entries: PokemonFlavorText[];
}

export type PokemonModalData = Partial<PokemonDetail & PokemonSpeciesDetail>;

export interface PokemonByRegionResponse {
  pokemon_entries: PokemonListEntry[];
}

export interface PokemonListPageProps {
  pokemonResponse: PaginatedResponse<Pokemon> | null;
  currentPage: number;
  totalPages: number;
  regionsResponse: NamedAPIResource[];
  pokemonByRegionResponse: PokemonListEntry[] | null;
  selectedRegion: string | undefined;
};

export interface PokemonModalProps {
  className?: string;
  pokemon: PokemonModalData;
  loading: boolean;
};