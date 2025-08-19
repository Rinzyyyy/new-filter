export default function usePagination(
  count: number,
  limit: number,
  page: number,
  setPage: (page: number) => void
) {
  const totalPages = Math.ceil(count / limit);
  const pageNumbers = getPageNumbers();
  const startItem = (page - 1) * limit + 1;
  const endItem = Math.min(page * limit, count);

  function handlePrevious() {
    if (page > 1) setPage(page - 1);
  }

  function handleNext() {
    if (page < totalPages) setPage(page + 1);
  }

  function handlePageClick(pageNumber: number) {
    setPage(pageNumber);
  }

  function getPageNumbers() {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      const start = Math.max(1, page - 2);
      const end = Math.min(totalPages, page + 2);

      if (start > 1) {
        pages.push(1);
        if (start > 2) pages.push("...");
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (end < totalPages) {
        if (end < totalPages - 1) pages.push("...");
        pages.push(totalPages);
      }
    }

    return pages;
  }

  return {
    totalPages,
    pageNumbers,
    startItem,
    endItem,
    handlePrevious,
    handleNext,
    handlePageClick,
  };
}
