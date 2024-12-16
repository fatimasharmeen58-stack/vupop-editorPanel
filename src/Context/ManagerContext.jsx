import React, { createContext, useState, useContext, useEffect } from "react";

const ManagerContext = createContext();

export const ManagerProvider = ({ children }) => {
  const [selectedMenu, setSelectedMenu] = useState("overview");
  const [upgradedSubscription, setUpgradedSubscription] = useState(false);

  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    if (path === "/manager/manageEditor") {
      setSelectedMenu("manageEditor");
    } else if (path === "/manager/exportSettings") {
      setSelectedMenu("exportSettings");
    } else if (path === "/manager/exportSettings") {
      setSelectedMenu("exportSettings");
    } else if (path === "/manager/invoices") {
      setSelectedMenu("invoices");
    } else if (path === "/manager/exportVideos") {
      setSelectedMenu("vault");
    } else if (path === "/manager/marketingAssets") {
      setSelectedMenu("marketingAssets");
    } else if (path === "/manager/settings") {
      setSelectedMenu("settings");
    } else if (path === "/manager/mySubscription") {
      setSelectedMenu("mySubscription");
    }
  }, [path]);

  return (
    <ManagerContext.Provider
      value={{
        selectedMenu,
        setSelectedMenu,
        upgradedSubscription,
        setUpgradedSubscription,
      }}
    >
      {children}
    </ManagerContext.Provider>
  );
};

export const useManager = () => {
  return useContext(ManagerContext);
};
