import React, { useState } from 'react'
import { IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import Activechats from "./components/activeChats"
import PastChats from "./components/pastChats"
import CreateChat from "./components/createChat/popup1"
import Popup2 from "./components/createChat/popup2"
import toast from "react-hot-toast";
import axios from "../../../../axios"


const Index = () => {
  const [newChat, setNewChat] = useState(false)
  const [locationPopup, setLocationPopup] = useState(false)
  const [banner, setBanner] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('')
  const [chatDuration, setChatDuration] = useState('')
  const [coordinates, setCoordinates] = useState({
    lat: null,
    lng: null,
  })
  const [proximity, setProximity] = useState(2)
  const [isAdded, setIsAdded] = useState(false)

  const editorId = localStorage.getItem("editorId");

  const [error, setError] = useState('')

  const AddChat = async () => {
    console.log("values are", banner, title, description, chatDuration, coordinates, proximity)
    const formData = new FormData();
    formData.append("file", banner);
    formData.append("name", title);
    formData.append("description", description);
    formData.append("location", [coordinates.lat, coordinates.lng]);
    formData.append("proximity", proximity);
    formData.append("endTime", chatDuration);
    formData.append("editor", editorId);
    toggleLocationPopup()

    try {
      const response = await axios.post(
          `communityChat/createCommunity`,formData
      );
      console.log("response", response)
      clearState()
      setIsAdded(prev => !prev)
      toast.success("Chat created successfully");

  } catch (err) {
      console.log(err);
      toast.warn("Some error ocuured during community creation");
  }
  }


  const toggleNewChat = () => {
    setNewChat(prev => !prev)
  }

  const clearState = () => {
    setBanner(null)
    setTitle('')
    setDescription('')
    setCoordinates({
      lat: null,
      lng: null,
    })
    setProximity(2)
  }

  const toggleLocationPopup = () => {
    if(banner == null || title=='' || description == '' || chatDuration == ''){
      console.log("in if")
      // toast.warn("Please fill all fields");
      setError("Please fill all fields")
      console.log("err..", error)
    }else{
    setNewChat(false)
    setLocationPopup(prev => !prev)
    setError("")
    }
  }


  const backLocationPopup = () => {
    toggleNewChat()
    setCoordinates({
      lat: null,
      lng: null,
    })
    setProximity(2)
    setLocationPopup(false)
  }
  const navigate = useNavigate();
  const handleBack = () => {
    navigate(-1, { replace: true });
  };


  return (
    <>
      <div className="max-w-full overflow-hidden">
        <div className="flex flex-row items-center justify-start justify-between my-4">
          <button
            onClick={handleBack}
            className="text-white text-3xl hover:bg-secondary hover:bg-opacity-50 px-4 py-1 rounded-sm"
          >
            <IoMdArrowRoundBack />
          </button>
          {/* new button and text */}
          <div className='flex justify-center items-center gap-2'>
            <p className='text-white'>Community</p>
            <button
              onClick={toggleNewChat}
              className="items-center flex px-2 py-1 rounded-lg font-semibold border border-primary text-black bg-primary hover:bg-black hover:text-primary"
            >
              New +
            </button>
          </div>
          <div></div>
        </div>
        <header className="px-4">
          <Activechats editor={editorId} isAdded={isAdded} />
          <PastChats editor={editorId} />
        </header>
      </div>
      <CreateChat
        isOpen={newChat}
        error={error}
        onClose={toggleNewChat}
        locationPopup={toggleLocationPopup}
        banner={banner}
        setBanner={setBanner}
        title={title}
        setTitle={setTitle}
        description={description}
        setDescription={setDescription}
        setChatDuration={setChatDuration}
      />

      <Popup2
        isOpen={locationPopup}
        isBack={backLocationPopup}
        onClose={toggleLocationPopup}
        coordinates={coordinates}
        setCoordinates={setCoordinates}
        proximity={proximity}
        setProximity={setProximity}
        onSubmit={AddChat}
      />
    </>
  )
}

export default Index