import React, { useState } from 'react'
import { IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import CommunityDetails from "./components/communityDetails"
import Messages from "./components/messages"

import Loader from "../../../../../../loader/loader";

const index = () => {
  const navigate = useNavigate();
    const { state } = useLocation();
    const [messageCount, setMessageCount] = useState(0)
    const items = state ? state.item : [];
    const [loading, setLoading] = useState(true);
  
    const handleBack = () => {
      navigate(-1, { replace: true });
    };

  return (
    <>
    {/* {loading ? (
        <div className=" min-h-screen p-4 py-60">
          <Loader />
        </div>
      ) : ( */}
    <div className="max-w-full overflow-hidden">
    <div className="flex flex-row items-center justify-start">
      <button
        onClick={handleBack}
        className="text-white text-3xl hover:bg-secondary hover:bg-opacity-50 px-4 py-1 rounded-sm"
      >
        <IoMdArrowRoundBack />
      </button>
    </div>
    <div className='flex'>
    <div style={{ flex: 2,  padding: '1rem' }}>
    <Messages data={items} community={items._id} setMessageCount={setMessageCount} setLoading={setLoading} />
      </div>

      {/* Second Section - One-third */}
      <div style={{ flex: 1, padding: '1rem' }}>
        <CommunityDetails data={items} messageCount={messageCount} />
      </div>
    </div>
    </div>
      {/* )} */}
      </>
  )
}

export default index