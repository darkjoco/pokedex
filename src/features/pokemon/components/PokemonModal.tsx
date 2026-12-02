'use client'
import Image from 'next/image';
import { capitalizeFirstLetter } from '@/utils/utils';
import { useRef } from 'react';
import { formatPokemonId } from '@/utils/utils';
import { SPRITES_URL } from '@/constants/constants';
import type { PokemonModalProps } from '@features/pokemon/types/pokemon.types';

export const PokemonModal = ( {className = '', pokemon = {}, loading}: PokemonModalProps ) => {

  const {
    name,
    names,
    id,
    color,
    shape,
    genera,
    evolves_from_species,
    flavor_text_entries,
    types,
    weight,
    height,
    moves,
    abilities
  } = pokemon;

  const dialogRef = useRef<HTMLDialogElement>(null);
  
  const descriptions = [
    ...new Set(
      (flavor_text_entries ?? [])
        .filter(({ language }) => language.name === 'es')
        .map(({ flavor_text }) =>
          flavor_text.replace(/\s+/g, ' ').trim()
        )
    ),
  ];

  // const dialog = dialogRef.current;
  // console.log(`closedBy: ${dialog?.closedBy}`, 'dialogRef.current: ', dialogRef.current);

  return (
    <dialog id="my-dialog" ref={dialogRef} className={`${className ? className+' ' : ''}pokemon-modal`} closedby="any">
      <div className="modal-content">
        {loading ? (
          <div className="text-center">
            <Image className="img-fluid" width="300" height="300" src="https://media.baamboozle.com/uploads/images/125978/1629738053_29014_gif-url.gif" alt="Loading..." />
          </div>
        ) : (
          <>
            <div className="modal-header">
              <div className="row">
                <div className="col-12">
                  <h5 className="modal-title mb-0">
                    {capitalizeFirstLetter(name ? name : '')}
                    &nbsp;|&nbsp;
                    {genera && genera.filter((entry) => entry.language.name === 'es').map((entry, index) => (
                      <span key={index}>{entry.genus}</span>
                    ))}
                    &nbsp;
                    {pokemon.is_legendary && <span className="badge bg-warning text-dark">Legendario</span>}
                  </h5>
                  <p className="mb-0"><b><small>N° {id && formatPokemonId(id)}</small></b></p>
                </div>
              </div>
              <button type="button" className="btn-close" commandfor="my-dialog" command="close" aria-label="Cerrar modal de Pokémon"></button>
            </div>
            <div className="modal-body">
              <article className="row">
                <header className="col-12">
                  <div className="row">
                    <div className="col-12 col-md-6 text-center">
                      <Image width="300" height="300" src={`${SPRITES_URL}/${id}.png`} alt={name ? name : ''} />
                    </div>
                    <div className="col-12 col-md-6">
                      <p className="mb-0">
                        <b>Nombres en el mundo:</b>
                      </p>
                      <div className="row">
                        {names && names.map((nameEntry, index) => (
                          <div className="col-6" key={index}>
                            <p className="px-12 mb-0">{nameEntry.language.name && capitalizeFirstLetter(nameEntry.language.name).split('-')[0] + ': '} {nameEntry.name}</p>
                          </div>
                        ))}
                      </div>
                      <p className="mb-0 mt-2"><small><b>Color:</b> {color ? capitalizeFirstLetter(color.name) : ''}</small></p>
                      <p className="mb-0"><small><b>Forma:</b> {shape ? capitalizeFirstLetter(shape.name) : ''}</small></p>
                      {evolves_from_species && (
                        <p className="mb-0"><small><b>Evolución previa:</b> {evolves_from_species && capitalizeFirstLetter(evolves_from_species.name)}</small></p>
                      )}
                      <p className="mb-0">
                        <small><b>Tipo:</b> {types?.map((type) => capitalizeFirstLetter(type.type.name)).join(', ')}</small>
                      </p>
                      <p className="mb-0">
                        <small><b>Peso:</b> {weight && weight / 10} kg</small>
                      </p>
                      <p>
                        <small><b>Altura:</b> {height && height / 10} m</small>
                      </p>
                    </div>
                  </div>
                </header>
                <section className="col-12">

                  <p><small><b>Ataques:</b> {moves?.map((move) => capitalizeFirstLetter(move.move.name)).join(', ')}</small></p>
                  <p><small><b>Habilidades:</b> {abilities?.map((ability) => capitalizeFirstLetter(ability.ability.name)).join(', ')}</small></p>
                  
                  {descriptions && 
                    <p>
                      <small>
                        <b>Información adicional:</b>
                      </small>
                    </p>
                  }
                  {descriptions && descriptions.map((entry, index) => (
                    <p className="mb-1" key={index}><small>{entry}</small></p>
                  ))}
                </section>
              </article>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}