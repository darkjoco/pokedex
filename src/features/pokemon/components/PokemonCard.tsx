'use client'
import Image from 'next/image';
import { capitalizeFirstLetter, formatPokemonId } from '@/utils/utils';
import { SPRITES_URL, gameboySpritesUrl } from '@/constants/constants';

interface PokemonCardProps {
  className?: string;
  pokemon: Pokemon;
  onClick: () => void;
}

interface Pokemon {
  name: string;
  url: string;
}

export const PokemonCard = ( {className = '', pokemon, onClick}: PokemonCardProps ) => {

  const {
    name,
    url
  } = pokemon;

  const id = Number(url.split('/').filter(Boolean).pop());

  return (
    <article className={`${className ? className+' ' : ''}pokemon-card`}>
      <div className="pokemon-card__inner">
        <header>
          <h2 className="mb-0">{capitalizeFirstLetter(name)}</h2>
          <p><small>N° {formatPokemonId(id)}</small></p>
        </header>
        <section>
          <figure>
            <Image width="100" height="100" src={`${SPRITES_URL}/${id}.png`} alt={name} loading="eager"/>
            <Image width="100" height="100" src={`${gameboySpritesUrl}/${id}.png`} alt={name} loading="eager" />
          </figure>
          <footer>
            <button
              className="btn btn-primary btn-sm rounded-pill px-3"
              command="show-modal"
              commandfor="my-dialog"
              onClick={(onClick)}
            >
              Ver detalle
            </button>
          </footer>
      </section>
      </div>
    </article>
  );
}