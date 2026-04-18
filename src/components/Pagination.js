import styled from 'styled-components';
import { useData } from './providers';
import { useCallback } from 'react';

export function Pagination() {
  const { info, activePage, setActivePage } = useData();
  const pageCount = info?.pages ?? 0;

  const pageClickHandler = useCallback(
    (index) => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActivePage(index);
    },
    [setActivePage]
  );

  const goFirst = useCallback(() => pageClickHandler(0), [pageClickHandler]);
  const goPrev = useCallback(() => pageClickHandler(activePage - 1), [
    activePage,
    pageClickHandler
  ]);
  const goNext = useCallback(() => pageClickHandler(activePage + 1), [
    activePage,
    pageClickHandler
  ]);
  const goLast = useCallback(() => pageClickHandler(pageCount - 1), [
    pageClickHandler,
    pageCount
  ]);

  if (pageCount <= 1) {
    return null;
  }

  return (
    <StyledPagination>
      {activePage > 0 && (
        <>
          <Page onClick={goFirst}>« First</Page>
          <Ellipsis>...</Ellipsis>
        </>
      )}

      {activePage > 0 && <Page onClick={goPrev}>{activePage}</Page>}

      <Page active>{activePage + 1}</Page>

      {activePage < pageCount - 1 && (
        <Page onClick={goNext}>{activePage + 2}</Page>
      )}

      {activePage < pageCount - 2 && (
        <>
          <Ellipsis>...</Ellipsis>
          <Page onClick={goLast}>Last »</Page>
        </>
      )}
    </StyledPagination>
  );
}

const StyledPagination = styled.div`
  width: 100%;
  text-align: center;
`;

const Page = styled.span`
  color: #fff;
  font-size: 18px;
  padding: 5px;
  cursor: pointer;
  transition: color 0.2s;
  ${({ active }) => active && 'color: #83bf46'};

  &:hover {
    color: #83bf46;
  }
`;

const Ellipsis = styled(Page)`
  cursor: default;

  &:hover {
    color: #fff;
  }
`;
