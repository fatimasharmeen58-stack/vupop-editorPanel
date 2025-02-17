import React, { useEffect, useState } from 'react';
import axios from "../../../../../axios";
import SearchField from './searchField';
import SortField from './sortField';
import Communities from "./communityList";

import Loader from "../../../../../loader/loader";

const ActiveChats = ({ editor, isAdded }) => {
  const [activeChats, setChats] = useState([]);
  const [noOfChats, setNoOfChats] = useState(0);
  const [activeFilterName, setFilterName] = useState('');
  const [activeSortBy, setSortBy] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(8);
  const [totalPages, setTotalPages] = useState(1);
  const [pageCache, setPageCache] = useState({}); // Cache for prefetched pages
  
  const [loading, setLoading] = useState(true);

  const buildCacheKey = (page, filterName, sortBy) => `${page}-${filterName}-${sortBy}`;

  // Fetch the data for the current page
  useEffect(() => {
    const getChats = async (page = currentPage) => {
      const cacheKey = buildCacheKey(page, activeFilterName, activeSortBy);
      try {
        if (pageCache[cacheKey]) {
          // Use cached data if available
          setChats(pageCache[cacheKey].data);
          setNoOfChats(pageCache[cacheKey].totalCommunities);
          setTotalPages(pageCache[cacheKey].totalPages);
        } else {
          // Fetch data if not in cache
          const response = await axios.get(
            `communityChat/getCommunities?active=true&sortBy=${activeSortBy}&name=${activeFilterName}&editor=${editor}&page=${page}&limit=${limit}`
          );
          setChats(response.data.data);
          setNoOfChats(response.data.totalCommunities);
          setTotalPages(response.data.totalPages);
          setLoading(false)

          // Cache the fetched page data
          setPageCache((prevCache) => ({
            ...prevCache,
            [cacheKey]: {
              data: response.data.data,
              totalCommunities: response.data.totalCommunities,
              totalPages: response.data.totalPages,
            },
          }));
        }
      } catch (err) {
        console.log(err);
      }
    };

    getChats();
  }, [activeSortBy, editor, activeFilterName, currentPage, limit, isAdded]);

  // Prefetch next page’s data
  useEffect(() => {
    const prefetchNextPage = async () => {
      const nextPage = currentPage + 1;
      const cacheKey = buildCacheKey(nextPage, activeFilterName, activeSortBy);

      if (currentPage < totalPages && !pageCache[cacheKey]) {
        try {
          const response = await axios.get(
            `communityChat/getCommunities?active=true&sortBy=${activeSortBy}&name=${activeFilterName}&editor=${editor}&page=${nextPage}&limit=${limit}`
          );

          // Cache the next page’s data
          setPageCache((prevCache) => ({
            ...prevCache,
            [cacheKey]: {
              data: response.data.data,
              totalCommunities: response.data.totalCommunities,
              totalPages: response.data.totalPages,
            },
          }));
        } catch (err) {
          console.log('Error prefetching next page:', err);
        }
      }
    };

    prefetchNextPage();
  }, [currentPage, totalPages, activeSortBy, activeFilterName, limit, editor, pageCache]);

  return (
    <>
    {loading ? (
        <div className=" min-h-screen p-4 py-60">
          <Loader />
        </div>
      ) : (
    <div className="max-w-full overflow-hidden">
      <div className="flex flex-row justify-between my-4">
        <p className="text-white">Active Chats ({noOfChats})</p>
        {noOfChats > 0 && (<>
        <div className="flex gap-x-4 justify-end">
          <SearchField onSearch={(term) => setFilterName(term)} />
          <SortField setSortField={setSortBy} />
        </div>
        </>)}
      </div>
      {noOfChats > 0 && (<>
      <Communities
        communities={activeChats}
        totalPages={totalPages}
        setPages={setCurrentPage}
      />
       </>)}
    </div>
      )}
      </>
  );
};

export default ActiveChats;
