import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import EditorLayout from "../layouts/EditorLayout";
import Home from "../Pages/EditorPanel/Home";
import Gallery from "../Pages/EditorPanel/Gallery";
import ExportVideo from "../Pages/EditorPanel/ExportVideo";
import Navbar from "../layouts/EditorLayout/components/Navbar";
import MyContentLibrary from "../Pages/EditorPanel/MyContent/MyContent";
import ExportBulkVideos from "../Pages/EditorPanel/ExportBulkVideos";
import ExportVideoGallery from "../Pages/EditorPanel/MyContent/Gallery";
import CommunityChat from "../Pages/EditorPanel/CommunityChat/AllChats/index"
import Chat from "../Pages/EditorPanel/CommunityChat/AllChats/components/communityChat/index"
import { useEffect } from "react";

const RedirectToExternal = () => {
  useEffect(() => {
    window.location.href = "https://vupop.io"; // Redirect to the external URL
  }, []);

  return null; // Render nothing
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <RedirectToExternal />, // Use the redirect component here
  },
  {
    path: "/editor/:id",
    element: <MainLayout />,
    children: [
      {
        path: "/editor/:id",
        element: <EditorLayout />,
        children: [
          {
            path: "",
            element: <Home />,
          },
        ],
      },
      {
        path: "/editor/:id/communityChat",
        element: (
          <div className="min-h-screen">
            <Navbar />
            <CommunityChat />
          </div>
        ),
      },
      {
        path: "/editor/:id/communityChat/chat",
        element: (
          <div className="min-h-screen">
            <Navbar />
            <Chat />
          </div>
        ),
      },
      {
        path: "/editor/:id/myContentLibrary",
        element: (
          <div className="min-h-screen">
            <Navbar />
            <MyContentLibrary />
          </div>
        ),
      },
      {
        path: "/editor/:id/myContentLibrary/gallery/:galleryId",
        element: (
          <div className="min-h-screen">
            <Navbar />
            <ExportVideoGallery />
          </div>
        ),
      },
      {
        path: "/editor/:id/gallery/:galleryId",
        element: (
          <div className="min-h-screen">
            <Navbar />
            <Gallery />
          </div>
        ),
      },
      {
        path: "/editor/:id/gallery/:galleryId/exportVideo",
        element: (
          <div className="min-h-screen">
            <Navbar />
            <ExportVideo />
          </div>
        ),
      },
      {
        path: "/editor/:id/exportBulkVideos",
        element: (
          <div className="min-h-screen">
            <Navbar />
            <ExportBulkVideos />
          </div>
        ),
      },
    ],
  },
]);

export default router;
