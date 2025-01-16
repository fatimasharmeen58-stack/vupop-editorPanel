import { useState, useEffect } from "react";
import Scroller from "./components/Scroller";
import axios from "../../../axios";
import { useParams } from "react-router-dom";

const Gallery = () => {
  const [items, setItems] = useState([]);
  const [id] = useState(localStorage.getItem("editorId"));
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchVideos = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`/clip/getCloudStorage?editor=${id}`);
        if (response) {
          // console.log(response?.data);
        }
        setItems(response?.data?.data?.data?.posts || []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchVideos();
  }, [id]);

  return (
    <div className="relative w-full mt-24">
      {loading ? (
        <div className="flex justify-center items-center w-full h-full">
          <p className="text-white">Loading...</p>
        </div>
      ) : (
        <header className="px-4 w-full">
          <Scroller items={items} />
        </header>
      )}
    </div>
  );
};

export default Gallery;
