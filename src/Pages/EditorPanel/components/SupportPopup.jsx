import React, { useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../../../axios";
import toast from "react-hot-toast";

const SupportPopup = ({ closeSupportPopup }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { id } = localStorage.getItem("editorId");
  //   console.log(id);

  const submitSupport = async (e) => {
    e.preventDefault();
    const formData = {
      editorId: id,
      name: name,
      email: email,
      message: message,
    };
    try {
      const response = await axios.post("/help/", formData);
      // console.log(response);

      if (response.status === 200) {
        // console.log("Help Message submitted successfully");
        toast.success("Help Message submitted successfully");
        closeSupportPopup();
      } else {
        console.log("Error submitting form");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.error);
    }
  };

  return (
    <div className="fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full h-full bg-black bg-opacity-50">
      <div className="rounded-lg shadow bg-secondary border border-gray-500 w-1/3 relative p-6">
        <h2 className="text-white text-2xl text-center tracking-wider mt-2 mb-12">
          Support
        </h2>
        <button
          type="button"
          onClick={closeSupportPopup}
          className="absolute top-5 right-4 tracking-widest bg-transparent bg-primary text-white hover:text-yellow-400 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center"
        >
          <svg
            className="w-4 h-4"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 14 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
            />
          </svg>
          <span className="sr-only">Close modal</span>
        </button>
        <p className="text-center tracking-wider text-white mb-4">
          Have a question or need assistance? Reach out to us via form below.
          We're eager to assist you.
        </p>
        <form onSubmit={submitSupport}>
          <div className="mb-4">
            <label
              className="block tracking-widest text-white mb-2"
              htmlFor="name"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border bg-transparent rounded-md text-white font-League_Spartan text-sm placeholder:text-gray-400 focus:outline-none focus:ring-0 focus:border-primary"
              placeholder="Type Name Here"
            />
          </div>
          <div className="mb-4">
            <label
              className="block tracking-widest text-white mb-2"
              htmlFor="email"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border bg-transparent rounded-md text-white font-League_Spartan text-sm placeholder:text-gray-400 focus:outline-none focus:ring-0 focus:border-primary"
              placeholder="Email Here"
            />
          </div>
          <div className="mb-4">
            <label
              className="block tracking-widest text-white mb-2"
              htmlFor="message"
            >
              Message
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows="4"
              className="w-full px-4 py-2 border bg-transparent rounded-md text-white font-League_Spartan text-sm placeholder:text-gray-400 focus:outline-none focus:ring-0 focus:border-primary"
              placeholder="Type your message here"
            ></textarea>
          </div>
          <div className="flex justify-between space-x-2">
            <button
              type="button"
              className="bg-gray-700 text-white px-4 py-2 rounded-md w-1/2"
              onClick={closeSupportPopup}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-primary font-semibold rounded-md text-md px-5 py-1.5 w-1/2"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SupportPopup;
