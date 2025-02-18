import React, { useEffect, useState } from 'react';
import axios from "../../../../../axios";
import SearchField from './searchField';
import SortField from './sortField';
import Communities from "./communityList";

const PastChats = ({ editor, isAdded }) => {
  const [activeChats, setChats] = useState([]);
  const [noOfChats, setNoOfChats] = useState(0);
  const [activeFilterName, setFilterName] = useState('');
  const [activeSortBy, setSortBy] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(8);
  const [totalPages, setTotalPages] = useState(1);
  const [pageCache, setPageCache] = useState({}); 

  const buildCacheKey = (page, filterName, sortBy) => `${page}-${filterName}-${sortBy}`;

  useEffect(() => {
    const getChats = async (page = currentPage) => {
      const cacheKey = buildCacheKey(page, activeFilterName, activeSortBy);
      console.log("Fetching page:", page);
      try {
        if (pageCache[cacheKey]) {
          setChats(pageCache[cacheKey].data);
          setNoOfChats(pageCache[cacheKey].totalCommunities);
          setTotalPages(pageCache[cacheKey].totalPages);
        } else {
          const response = await axios.get(
            `communityChat/getCommunities?active=false&sortBy=${activeSortBy}&name=${activeFilterName}&editor=${editor}&page=${page}&limit=${limit}`
          );
          console.log("API Response:", response.data);
          setChats(response.data.data);
          setNoOfChats(response.data.totalCommunities);
          setTotalPages(response.data.totalPages);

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
  }, [activeSortBy, editor, activeFilterName, currentPage, limit, isAdded, pageCache]);

  return (
    <div className="max-w-full overflow-hidden">
      <div className="flex flex-row justify-between my-4">
        <p className="text-white">Past Chats ({noOfChats})</p>
        <div className="flex gap-x-4 justify-end">
          <SearchField onSearch={(term) => setFilterName(term)} />
          <SortField setSortField={setSortBy} />
        </div>
      </div>
      <Communities
        communities={activeChats}
        totalPages={totalPages}
        setPages={setCurrentPage}
        isActive={false}
      />
    </div>
  );
};

export default PastChats;
