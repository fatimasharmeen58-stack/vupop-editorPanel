/* eslint-disable react/prop-types */
const Mentions = ({ state, toggle }) => {
  return (
    <button
      className={`flex max-w-36 items-center justify-center gap-2 px-4 py-2 rounded-md font-bold  ${
        state
          ? "bg-primary text-backgroundColor"
          : "bg-backgroundColor text-primary hover:bg-secondary"
      }`}
      onClick={toggle}
    >
      <span>Mentions</span>
    </button>
  );
};

export default Mentions;
