import { useEffect } from "react";
import { Outlet, useParams, useLocation, useNavigate } from "react-router-dom";

const MainLayout = () => {

  const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
      // Check if the current path is not exactly "/editor/:id"
      console.log("location", location.pathname)
      if (location.pathname != `/editor/${id}`) {
        navigate(`/editor/${id}`); // Redirect to "/editor/:id"
      }
    }, []);

    
  return (
    <div className="bg-backgroundColor">
      <Outlet />
    </div>
  );
};

export default MainLayout;
