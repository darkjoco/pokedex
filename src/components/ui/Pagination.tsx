import Link from 'next/link';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  selectedRegion: string;
}

export const Pagination = ({
  currentPage,
  totalPages,
  selectedRegion,
}: PaginationProps) => {
  const regionHandler = selectedRegion ? `&region=${selectedRegion}` : '';
  return (
    <>
      <p><b>Página {currentPage} de {totalPages}</b></p>
      <nav className="justify-content-center d-flex" aria-label="Page navigation">
        <ul className="pagination">
          <li className="page-item">
              <Link className={`page-link text-gray${currentPage === 1 ? ' disabled' : ''}`} href={`/?page=${currentPage - 1}${regionHandler}`} scroll={false}>
                Anterior
              </Link>
            </li>
          <li className="page-item">
              <Link className={`page-link text-gray${currentPage === totalPages ? ' disabled' : ''}`} href={`/?page=${currentPage + 1}${regionHandler}`} scroll={false}>
                Siguiente
              </Link>
            </li>
        </ul>
      </nav>
    </>
  );
};