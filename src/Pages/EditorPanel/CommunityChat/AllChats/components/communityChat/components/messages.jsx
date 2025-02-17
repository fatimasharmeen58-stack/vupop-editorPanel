import React, { useEffect, useState, useRef } from 'react';
import axios from "../../../../../../../axios";
import SentMessage from "./sendMessage";
import RecieveMessage from "./recievedMessage";
import { io } from 'socket.io-client';

const socket = io(import.meta.env.VITE_CHAT_URL);

const Messages = ({ community, setMessageCount, setLoading }) => {
  const [page, setPage] = useState(1);
  const [limit] = useState(40);
  const [message, setMessage] = useState('');
  const [chats, setChats] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const chatContainerRef = useRef(null);
  const lastMessageRef = useRef(null); // New ref for the last message

  const editorId = localStorage.getItem("editorId");

  useEffect(() => {
    const getMessages = async () => {
      try {
        const response = await axios.get(
          `communityChat/getMessages?communityId=${community}&userId=${editorId}&page=${page}&limit=${limit}`
        );
  
        if (page === 1) {
          setChats(response.data.data.chats);
        } else {
          setChats((prevChats) => [...response.data.data.chats, ...prevChats]);
        }
  
        setMessageCount(response.data.data.messageCount);
        setHasMore(response.data.data.chats.length === limit);
      } catch (err) {
        console.error("Error fetching messages:", err);
      }
    };
  
    getMessages();
  }, [community, page, limit]);
  

  const handleScroll = () => {
  if (chatContainerRef.current.scrollTop === 0 && hasMore) {
    console.log("Scrolled to the top, loading more messages...");

    const previousHeight = chatContainerRef.current.scrollHeight;

    // Increment the page number
    setPage((prevPage) => {
      console.log(`Current page: ${prevPage}, loading page: ${prevPage + 1}`);
      return prevPage + 1;
    });

    // Wait for new messages to render and adjust scroll position
    setTimeout(() => {
      if (chatContainerRef.current) {
        const newHeight = chatContainerRef.current.scrollHeight;
        chatContainerRef.current.scrollTop = newHeight - previousHeight;
      }
    }, 100);
  }
};

  

  // Scroll to the bottom when chats change or new messages are added
  // Scroll to the bottom when chats change or new messages are added
useEffect(() => {
  if (chatContainerRef.current) {
    const isUserAtBottom =
      chatContainerRef.current.scrollHeight - chatContainerRef.current.scrollTop ===
      chatContainerRef.current.clientHeight;

    // Scroll to the bottom only if the user is already at the bottom
    if (isUserAtBottom) {
      lastMessageRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }
}, [chats]);


const sendMsg = () => {
  if (message.trim()) {
    const newMessage = {
      _id: Date.now(), // Use a unique temporary ID for now
      community,
      senderId: editorId,
      senderType: 'Editor',
      message,
      date: new Date().toISOString(),
    };

    // Emit the message
    socket.emit("sendCommunityChat", newMessage);

    // Optimistically add the message to the chat list
    setChats((prevChats) => [...prevChats, newMessage]);
    setMessage('');
  }
};


useEffect(() => {
  socket.on("communityChats", (updatedChats) => {
    setChats((prevChats) => {
      // Filter out any messages that already exist in prevChats
      const newMessages = updatedChats.chats.filter(
        (newChat) => !prevChats.some((prevChat) => prevChat._id === newChat._id)
      );

      // Append only new messages
      return [...prevChats, ...newMessages];
    });

    setMessageCount(updatedChats.messageCount);
  });

  return () => {
    socket.off("communityChats");
  };
}, []);


  return (
    <div
      ref={chatContainerRef}
      onScroll={handleScroll}
      className="flex flex-col h-[40rem] overflow-y-auto border border-gray-500 text-white rounded-lg"
    >
      <div className="flex-grow overflow-y-auto max-h-[40rem] px-4 py-2">
        {chats && chats.length > 0 &&
          chats
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .map((val, ind) => (
              <div
                key={ind}
                ref={ind === chats.length - 1 ? lastMessageRef : null} // Set ref to last message
              >
                {val.senderId === editorId ? (
                  <SentMessage data={val} />
                ) : (
                  <RecieveMessage data={val} />
                )}
              </div>
            ))
        }
      </div>

      {/* Input Section */}
      <div className="flex items-center px-4 py-2 bg-[#1B1B1C] rounded-lg shadow-lg">
        <input
          type="text"
          placeholder="Type your message"
          className="flex-grow bg-transparent outline-none text-white placeholder-gray-500 px-2"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault(); // Prevents a newline in the input
              sendMsg();
            }
          }}
        />
        <button
          className="ml-2 bg-primary p-2 rounded-lg hover:bg-primary"
          onClick={sendMsg}
        >
          <img src='/icons/send.svg' />
        </button>
      </div>
    </div>
  );
};

export default Messages;
