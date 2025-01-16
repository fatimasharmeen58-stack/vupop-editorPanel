import { FiZoomIn, FiZoomOut } from "react-icons/fi";

function Zoomer({ zoomLevel, setZoomLevel, setPages, loading }) {
  const handleZoomIn = () => {
    if (zoomLevel < 2.5) {
      setZoomLevel((prevZoom) => prevZoom + 0.25);
      setPages(1);
    }
  };

  const handleZoomOut = () => {
    if (zoomLevel > 1) {
      setZoomLevel((prevZoom) => prevZoom - 0.25);
      setPages(1);
    }
  };

  // console.log(zoomLevel);

  return (
    <div className="flex items-center justify-end">
      <button onClick={handleZoomOut} className="p-2" disabled={loading}>
        <FiZoomOut className="w-6 h-6 text-primary" />
      </button>
      <div className="relative w-40 h-1 bg-secondary rounded-full">
        <div
          className="absolute h-1 bg-primary rounded-full"
          style={{ width: `${((zoomLevel - 1) / 1.5) * 100}%` }}
        ></div>
        <div
          className="absolute w-3 h-3 bg-black border rounded-full transform -translate-y-1/3"
          style={{ left: `calc(${((zoomLevel - 1) / 1.5) * 100}% - 8px)` }}
        ></div>
      </div>
      <button onClick={handleZoomIn} className="p-2" disabled={loading}>
        <FiZoomIn className="w-6 h-6 text-primary" />
      </button>
    </div>
  );
}

export default Zoomer;
