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
  const [pageCache, setPageCache] = useState({}); 
  const [loading, setLoading] = useState(true)

  const buildCacheKey = (page, filterName, sortBy) => `${page}-${filterName}-${sortBy}`;

  useEffect(() => {
    const getChats = async (page = currentPage) => {
      const cacheKey = buildCacheKey(page, activeFilterName, activeSortBy);
      console.log("Fetching page:", page);
  
      setLoading(true); // Show loading when fetching data
  
      try {
        // Force a fresh fetch if isAdded changes
        if (pageCache[cacheKey] && !isAdded) {
          setChats(pageCache[cacheKey].data);
          setNoOfChats(pageCache[cacheKey].totalCommunities);
          setTotalPages(pageCache[cacheKey].totalPages);
        } else {
          // Fetch new data
          const response = await axios.get(
            `communityChat/getCommunities?active=true&sortBy=${activeSortBy}&name=${activeFilterName}&editor=${editor}&page=${page}&limit=${limit}`
          );
  
          console.log("API Response:", response.data);
  
          setChats(response.data.data);
          setNoOfChats(response.data.totalCommunities);
          setTotalPages(response.data.totalPages);
  
          // Update the cache with fresh data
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
        console.log("Error fetching chats:", err);
      } finally {
        setLoading(false); // Ensure loading is turned off
      }
    };
  
    getChats();
  }, [activeSortBy, editor, activeFilterName, currentPage, limit, isAdded]); // Make sure isAdded is in the dependency array
  
  useEffect(() => {
console.log("is added", isAdded)
  },[isAdded])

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
