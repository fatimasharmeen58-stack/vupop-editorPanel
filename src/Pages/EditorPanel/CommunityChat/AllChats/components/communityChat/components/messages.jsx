import React, { useEffect, useState, useRef } from 'react';
import axios from "../../../../../../../axios";
import SentMessage from "./sendMessage";
import RecieveMessage from "./recievedMessage";
import { io } from 'socket.io-client';

const socket = io(import.meta.env.VITE_CHAT_URL);

const Messages = ({ community, setMessageCount }) => {
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [message, setMessage] = useState('');
  const [chats, setChats] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const chatContainerRef = useRef(null);

  const editorId = localStorage.getItem("editorId");

  // Fetch messages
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

  // Scroll to the bottom initially
  useEffect(() => {
    if (chatContainerRef.current && page === 1) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chats, page]);

  // Handle loading older messages on scroll
  const handleScroll = () => {
    if (chatContainerRef.current.scrollTop === 0 && hasMore) {
      const currentHeight = chatContainerRef.current.scrollHeight;
      setPage((prevPage) => prevPage + 1);

      // Maintain scroll position after loading more messages
      setTimeout(() => {
        if (chatContainerRef.current) {
          chatContainerRef.current.scrollTop =
            chatContainerRef.current.scrollHeight - currentHeight;
        }
      }, 100);
    }
  };

  // Send message
  const sendMsg = () => {
    if (message.trim()) {
      const data = {
        community,
        senderId: editorId,
        senderType: 'Editor',
        message,
      };
      socket.emit("sendCommunityChat", data);
      setMessage('');
    }
  };

  // Listen for new messages
  useEffect(() => {
    socket.on("communityChats", (updatedChats) => {
      setChats(updatedChats.chats);
      setMessageCount(updatedChats.messageCount);

      setTimeout(() => {
        if (chatContainerRef.current) {
          chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
      }, 0);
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
              <div key={ind}>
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
        />
        <button
          className="ml-2 bg-yellow-500 p-2 rounded-full hover:bg-yellow-600"
          onClick={sendMsg}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Messages;
