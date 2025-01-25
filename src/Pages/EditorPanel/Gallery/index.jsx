import Scroller from "./components/Scroller";
import { IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

const Gallery = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const items = state ? state.item : [];

  const handleBack = () => {
    navigate(-1, { replace: true });
  };

  return (
    <div className="max-w-full overflow-hidden">
      <div className="flex flex-row items-center justify-start">
        <button
          onClick={handleBack}
          className="text-white text-3xl hover:bg-secondary hover:bg-opacity-50 px-4 py-1 rounded-sm"
        >
          <IoMdArrowRoundBack />
        </button>
      </div>
      <header className="px-4">
        <Scroller data={items} />
      </header>
    </div>
  );
};

export default Gallery;
