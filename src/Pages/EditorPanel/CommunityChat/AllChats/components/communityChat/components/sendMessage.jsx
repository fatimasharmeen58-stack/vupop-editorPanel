import React from 'react'

const sendMessage = ({data}) => {
    const formatTime = (dateString) => {
        const date = new Date(dateString);
        const today = new Date();
      
        // Check if the date is today
        const isToday =
          date.getDate() === today.getDate() &&
          date.getMonth() === today.getMonth() &&
          date.getFullYear() === today.getFullYear();
      
        // If the date is today, show only the time
        if (isToday) {
          return date.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          });
        }
      
        // Otherwise, show the date and time
        return date.toLocaleDateString([], {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }) 
      };
      

  return (
    <div className='flex justify-end items-center w-30 m4-3'>
  <p className='text-gray-500' >{formatTime(data.date)}</p>
        <div className='p-2 mb-2 m-2 bg-primary text-black rounded-md inline-block max-w-[50%] break-words'>
            <p style={{ fontFamily: "Arial, sans-serif", textTransform: "none" }}>{data.message}</p>
        </div>
       
    </div>
  )
}

export default sendMessage