import Scroller from "./components/Scroller";
import { useParams, useLocation } from "react-router-dom";

const Gallery = () => {
  const { state } = useLocation(); // Using useLocation hook to access location object
  const items = state ? state.item : []; // Check if state exists before accessing posts
  // console.log(items);

  return (
    <div>
      <header className="px-4">
        <Scroller data={items} />
      </header>
    </div>
  );
};

export default Gallery;
