import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="bg-backgroundColor">
      <Outlet />
    </div>
  );
};

export default MainLayout;
