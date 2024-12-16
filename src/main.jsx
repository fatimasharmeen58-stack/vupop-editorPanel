import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import RouterSetup from "./utils/router";
import CustomToaster from "./utils/CustomToaster";
import { EditorsProvider } from "./Context/EditorContext";
import { ManagerProvider } from "./Context/ManagerContext";
import { VideosProvider } from "./Context/VideosContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  // <React.StrictMode>
  <ManagerProvider>
    <EditorsProvider>
      <VideosProvider>
        <CustomToaster />
        <RouterProvider router={RouterSetup} />
      </VideosProvider>
    </EditorsProvider>
  </ManagerProvider>
  // </React.StrictMode>
);
