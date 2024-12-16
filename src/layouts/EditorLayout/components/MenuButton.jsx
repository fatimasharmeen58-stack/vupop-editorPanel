/* eslint-disable react/prop-types */
const MenuButton = ({ title }) => {
  return (
    <button
      className={`flex items-center justify-between gap-2 px-4 py-2 rounded-md text-primary hover:bg-secondary`}
    >
      <span>{title}</span>
    </button>
  );
};

export default MenuButton;
