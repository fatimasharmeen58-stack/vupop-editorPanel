import React, { useEffect, useState, useRef } from 'react';
import axios from "../../../../../../../axios";
import SentMessage from "./sendMessage";
import RecieveMessage from "./recievedMessage";
import { io } from 'socket.io-client';

const Messages = ({ data, community, setMessageCount, setLoading }) => {
  // const socket = io("http://localhost:8002/chat", {
  //   transports: ["websocket"],
  //   withCredentials: true,
  // });
  
  // console.log("socket", socket, import.meta.env.VITE_CHAT_URL)

  const [socket, setSocket] = useState(io('wss://staging-backend.vupop.io/chat'))
  
  const [page, setPage] = useState(1); // Current page being fetched
  const [limit] = useState(20); // Messages per page
  const [message, setMessage] = useState('');
  const [chats, setChats] = useState([]);
  const [hasMore, setHasMore] = useState(true); // Track if there are more messages to load
  const [isAtBottom, setIsAtBottom] = useState(true); // Track if scrolled to the bottom

  const chatContainerRef = useRef(null);
  const innerChatContainerRef = useRef(null);
  const lastMessageRef = useRef(null);

  const [isActive, setIsActive] = useState(true)

  const editorId = localStorage.getItem("editorId");

  useEffect(() => {
    console.log("data", data)
    const now = new Date(); // Current date and time
    const endTime = new Date(data.endTime); // Convert endTime to a Date object

    if (endTime > now) {
      setIsActive(false)
    } else {
      setIsActive(true)
    }
  }, [data])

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
        // if (chats.length > 0) {

        //   const sortedResponseChats = response.data.data.chats.sort((a, b) => a._id.localeCompare(b._id));
        //   const sortedChats = chats.sort((a, b) => a._id.localeCompare(b._id));

        //   console.log(sortedResponseChats, sortedChats)
        //   if (JSON.stringify(sortedResponseChats) != JSON.stringify(sortedChats)) {
        //     console.log("in chat");
        //     setChats(response.data.data.chats);
        //   }
        // }
        // else {
          setChats(response.data.data.chats);
        // }

        // setChats(response.data.data.chats);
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

  // UseEffect to load messages every 15 seconds
  // useEffect(() => {
  //   if (page == 1) {
  //     if (innerChatContainerRef.current) {
  //       const { scrollTop, scrollHeight, clientHeight } = innerChatContainerRef.current;

  //       // const intervalId = setInterval(() => {
  //         if (scrollHeight - scrollTop === clientHeight) {
  //           loadMessages(page); // Load messages every 15 seconds
  //         }
  //         // loadMessages(page); // Load messages every 15 seconds
  //       // }, 200); // 15 seconds

  //       // Clean up the interval when the component unmounts or page changes
  //       // return () => {
  //       //   clearInterval(intervalId);
  //       // };
  //     }
  //   }

  // }, []);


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

      console.log("in send msg", newMessage);
      socket.on("connect", () => {
        console.log("Socket connected:", socket.id); // Should log the socket ID
        // socket.emit("sendCommunityChat", newMessage);
      });
       // Emit the message
       console.log("Emitting message:", newMessage); // Add this log
       socket.emit("sendCommunityChat", newMessage, (ack) => {
         console.log("Message acknowledged by server:", ack);

       });

    //    socket.on('communityChats', (updatedChats) => {
    //     console.log('Received communityChats in send:', updatedChats);
    // });

      // Optimistically add the message to the chat list
      setChats((prevChats) => [...prevChats, newMessage]);
      setMessage('');
    }
  };




  useEffect(() => {
    console.log("in use effect")
    socket.on("connect", () => {
      console.log("Socket connected in useEffect:", socket.id); // Log socket ID when connected

      socket.on('communityChats', (updatedChats) => {
        console.log('Received communityChats:', updatedChats);
      
        if(page == 1){
        setChats(updatedChats.chats);
        }

        return () => {
          console.log("disconnect")
          socket.disconnect();
        };
    });
    })


  }, [data]);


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
          style={{ fontFamily: "Arial, sans-serif", textTransform: "none" }}
          className="flex-grow bg-transparent outline-none text-white placeholder-gray-500 px-2 "
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              sendMsg();
            }
          }}
          disabled={isActive}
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
