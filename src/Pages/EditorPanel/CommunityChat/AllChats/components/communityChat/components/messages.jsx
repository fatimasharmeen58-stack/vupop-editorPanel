import React, { useEffect, useState, useRef } from 'react';
import axios from "../../../../../../../axios";
import SentMessage from "./sendMessage";
import RecieveMessage from "./recievedMessage";
import { io } from 'socket.io-client';

const socket = io(import.meta.env.VITE_CHAT_URL);

const Messages = ({ community, setMessageCount, setLoading }) => {
  const [page, setPage] = useState(1); // Current page being fetched
  const [limit] = useState(30); // Messages per page
  const [message, setMessage] = useState('');
  const [chats, setChats] = useState([]);
  const [hasMore, setHasMore] = useState(true); // Track if there are more messages to load
  const [isAtBottom, setIsAtBottom] = useState(true); // Track if scrolled to the bottom

  const chatContainerRef = useRef(null);
  const innerChatContainerRef = useRef(null);
  const lastMessageRef = useRef(null);

  const editorId = localStorage.getItem("editorId");

  useEffect(() => {
    loadMessages(page); // Load initial messages
  }, [community, page, limit, editorId]);

  const loadMessages = async (pageNumber) => {
    try {
      setLoading(true);
      const response = await axios.get(
        `communityChat/getMessages?communityId=${community}&userId=${editorId}&page=${pageNumber}&limit=${limit}`
      );

      if (pageNumber === 1) {
        setChats(response.data.data.chats);
      } else {
        setChats((prevChats) => [...response.data.data.chats, ...prevChats]);
      }

      setMessageCount(response.data.data.messageCount);
      setHasMore(response.data.data.chats.length === limit); // Set hasMore based on response length
    } catch (err) {
      console.error("Error fetching messages:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleScroll = () => {
    if (innerChatContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = innerChatContainerRef.current;
  
      // Check if scrolled to the top
      if (scrollTop === 0 && hasMore) {
        setPage((prevPage) => prevPage + 1); // Load more messages when scrolled to the top
      }
  
      // Check if scrolled to the bottom
      if (scrollHeight - scrollTop === clientHeight) {
        setIsAtBottom(true);
      } else {
        setIsAtBottom(false);
      }
    }
  };

  // Detect if user was at the bottom before page load
  useEffect(() => {
    if (chatContainerRef.current) {
      const scrollPosition = chatContainerRef.current.scrollTop + chatContainerRef.current.clientHeight;
      const scrollHeight = chatContainerRef.current.scrollHeight;
      setIsAtBottom(scrollPosition === scrollHeight); // Set to true if at the bottom
    }
  }, [chats]);

  // Handle new messages loading without scrolling to the bottom unless necessary
  useEffect(() => {
    if (isAtBottom) {
      // If user is at the bottom, scroll to the latest message after loading more
      lastMessageRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chats]);

  const sendMsg = () => {
    if (message.trim()) {
      const newMessage = {
        _id: Date.now(),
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
        const newMessages = updatedChats.chats.filter(
          (newChat) => !prevChats.some((prevChat) => prevChat._id === newChat._id)
        );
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
      className="flex flex-col h-[40rem] overflow-y-auto border border-gray-500 text-white rounded-lg"
    >
      <div
        ref={innerChatContainerRef}
        onScroll={handleScroll}
        className="flex-grow overflow-y-auto max-h-[40rem] px-4 py-2"
      >
        {chats && chats.length > 0 &&
          chats
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .map((val, ind) => (
              <div key={ind} ref={ind === chats.length - 1 ? lastMessageRef : null}>
                {val.senderId === editorId ? (
                  <SentMessage data={val} />
                ) : (
                  <RecieveMessage data={val} />
                )}
              </div>
            ))}
      </div>

      <div className="flex items-center px-4 py-2 bg-[#1B1B1C] rounded-lg shadow-lg">
        <input
          type="text"
          placeholder="Type your message"
          className="flex-grow bg-transparent outline-none text-white placeholder-gray-500 px-2"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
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
