import React, { useState, useEffect } from 'react';
import CommunityCard from './communityCard';

const CommunityList = ({ communities, totalPages, setPages, isActive }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageContent, setPageContent] = useState(communities);
  const [stableTotalPages, setStableTotalPages] = useState(totalPages);
  const [isLoading, setIsLoading] = useState(false);

  // Handle page changes with loading state
  const handlePageChange = (page) => {
    if (page < 1 || page > stableTotalPages) return; // Prevent invalid page changes
    setIsLoading(true); // Start loading animation
    setCurrentPage(page);
    setPages(page); // Notify parent to fetch new data
  };

  // Update content and stable page count after new data is loaded
  useEffect(() => {
    setPageContent(communities);
    setStableTotalPages(totalPages); // Update pages only after successful load
    setIsLoading(false); // Stop loading
  }, [communities, totalPages]);

  // Adjust current page if it exceeds the new total pages
  useEffect(() => {
    if (currentPage > stableTotalPages) {
      setCurrentPage(stableTotalPages);
    }
  }, [stableTotalPages, currentPage]);

  // Calculate the visible pages for pagination
  const getVisiblePages = () => {
    let start = Math.max(1, currentPage - 1);
    let end = Math.min(stableTotalPages, start + 2);

    if (end - start < 2 && start > 1) {
      start = Math.max(1, end - 2);
    }

    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  const visiblePages = getVisiblePages();

  return (
    <div>
      {/* Community Cards */}
      <div
        className={`grid grid-cols-4 gap-6 transition-opacity duration-300 ${
          isLoading ? 'opacity-50' : 'opacity-100'
        }`}
      >
        {pageContent.map((val, ind) => (
          <CommunityCard key={ind} data={val} isActive={false} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-end items-center mt-8 space-x-2 text-white">
        {/* Previous Button */}
        <button
          className="px-4 py-2 rounded-lg text-primary"
          disabled={currentPage === 1}
          onClick={() => handlePageChange(currentPage - 1)}
        >
          Previous
        </button>

        {/* Page Numbers */}
        {visiblePages.map((page) => (
          <button
            key={page}
            className={`px-4 py-2 rounded-lg ${
              currentPage === page ? 'bg-primary text-black' : 'text-primary'
            }`}
            onClick={() => handlePageChange(page)}
          >
            {page}
          </button>
        ))}

        {/* Next Button */}
        <button
          className="px-4 py-2 rounded-lg text-primary"
          disabled={currentPage === stableTotalPages}
          onClick={() => handlePageChange(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default CommunityList;
