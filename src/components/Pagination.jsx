import React, { useState } from "react";

const Pagination = () => {
  const totalPages = 10;
  const [currentPage, setCurrentPage] = useState(1);

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="bg-blue-100 flex items-center justify-center gap-2 ">
  
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`px-4 py-2 rounded-lg border text-sm font-medium transition
          ${
            currentPage === 1
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-blue-100 hover:bg-gray-100 text-gray-700"
          }`}
      >
        Prev
      </button>

   
      {[...Array(totalPages)].map((_, index) => {
        const page = index + 1;

        return (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            className={`w-10 h-10 rounded-lg text-sm font-medium transition
              ${
                currentPage === page
                  ? "bg-blue-500 text-white"
                  : "bg-blue-100 border hover:bg-gray-100 text-gray-700"
              }`}
          >
            {page}
          </button>
        );
      })}

   
      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`px-4 py-2 rounded-lg border text-sm font-medium transition
          ${
            currentPage === totalPages
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-blue-100 hover:bg-gray-100 text-gray-700"
          }`}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;