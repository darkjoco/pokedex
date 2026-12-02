import Link from 'next/link';
import { capitalizeFirstLetter } from '@/utils/utils';
import Image from 'next/image';
import type { NamedAPIResource } from '@/types/api.types';

interface HeaderProps {
  className?: string;
  regions: NamedAPIResource[];
  selectedRegion?: string;
}

export const Header = ({ className,regions, selectedRegion = '' }: HeaderProps) => {
  return (
    <header className={`container-fluid${className ? ' '+className : ''}`}>
      <div className="row">
        <div className="col-12 text-center">
          <Image width="256" height="101" src="https://to-pokedex.netlify.app/img/poke-title.png" alt="Pokedex Logo" loading="eager" />
        </div>
        <nav>
          <Link
            className={`badge text-decoration-none text-white m-1${selectedRegion === '' ? ' bg-primary' : ' bg-secondary'}`}
            href={`/`}
            scroll={false}
          >
            Todos
          </Link>

          {regions.map((region) => {
            const regionId = region.url.split('pokedex/')[1].replace('/', '');
            return <Link
              className={`badge text-decoration-none text-white m-1${regionId === selectedRegion ? ' bg-primary' : ' bg-secondary'}`}
              key={region.name}
              href={`/?page=1&region=${regionId}`}
              scroll={false}
            >
              {capitalizeFirstLetter(region.name)}

            </Link>
          })}
        </nav>
      </div>
    </header>
  );
};