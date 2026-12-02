import Link from 'next/link';
import { capitalizeFirstLetter } from '@/utils/utils';
import Image from 'next/image';

interface HeaderProps {
  className?: string;
  regions: any;
  selectedRegion: string;
}

export const Header = ({ className,regions, selectedRegion = '' }: HeaderProps) => {
  return (
    <header className={`container-fluid${className ? ' '+className : ''}`}>
      <div className="row">
        <div className="col-12 text-center">
          <Image width="256" height="101" src="https://to-pokedex.netlify.app/img/poke-title.png" alt="Pokedex Logo" />
        </div>
        <nav>
          <Link
            className={`badge text-decoration-none text-white m-1${selectedRegion === '' ? ' bg-primary' : ' bg-secondary'}`}
            href={`/`}
            scroll={false}
          >
            Todos
          </Link>

          {regions?.map((region: any) => {
            const regionId = region.url.split('pokedex/')[1].replace('/', '');
            console.log('regionId: ', regionId, 'selectedRegion: ', selectedRegion);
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