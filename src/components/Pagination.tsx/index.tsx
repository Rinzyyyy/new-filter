import React from "react";
import usePagination from "./usePagination";

type PaginationProps = {
  page: number;
  setPage: (page: number) => void;
  count: number;
  limit?: number;
};

const Pagination = ({ page, setPage, count, limit = 50 }: PaginationProps) => {
  const {
    totalPages,
    pageNumbers,
    startItem,
    endItem,
    handlePrevious,
    handleNext,
    handlePageClick,
  } = usePagination(count, limit, page, setPage);

  if (totalPages <= 1) return <></>;

  return (
    <div className="flex flex-col items-center gap-4 mt-8">
      {/* Page info */}
      <div className="text-sm">
        顯示 {startItem}-{endItem} 項，共 {count} 項結果
      </div>

      {/* Pagination controls */}
      <div className="flex items-center gap-2">
        {/* Previous button */}
        <button
          onClick={handlePrevious}
          disabled={page === 1}
          className="px-3 py-2 text-sm border rounded-md 
                     disabled:opacity-50 disabled:cursor-not-allowed
                     hover:bg-gray-50 transition-colors"
        >
          上一頁
        </button>

        {/* Page numbers */}
        <div className="flex gap-1">
          {pageNumbers?.map((pageNum, index) => (
            <React.Fragment key={index}>
              {pageNum === "..." ? (
                <span className="px-3 py-2 text-gray-500">...</span>
              ) : (
                <button
                  onClick={() => handlePageClick(pageNum as number)}
                  className={`px-3 py-2 text-sm border rounded-md transition-colors
                    ${
                      page === pageNum
                        ? "bg-slate-500 text-white border-blue-500"
                        : "hover:bg-gray-50 border-gray-300"
                    }`}
                >
                  {pageNum}
                </button>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Next button */}
        <button
          onClick={handleNext}
          disabled={page === totalPages}
          className="px-3 py-2 text-sm border rounded-md 
                     disabled:opacity-50 disabled:cursor-not-allowed
                     hover:bg-gray-50 transition-colors"
        >
          下一頁
        </button>
      </div>
    </div>
  );
};

export default Pagination;
