import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "../axios";

const EditorsContext = createContext();

export const EditorsProvider = ({ children }) => {
  const [editors, setEditors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [broadcasterId, setBroadcasterId] = useState();
  const [managerName, setManagerName] = useState("");
  const [tier, setTier] = useState("");
  const [managerLogo, setManagerLogo] = useState("");

  const [reloadEditors, setReLoadEditors] = useState(false);

  const fetchEditors = async () => {
    setLoading(true);
    const broadcaster = JSON.parse(localStorage.getItem("broadcasterData"));
    try {
      const response = await axios.get(`/user/editors/${broadcaster?._id}`);
      console.log("id for broad", broadcaster._id);

      console.log(response.data.data.editors);

      setEditors(response.data.data.editors);
    } catch (err) {
      setError("Failed to fetch editors.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (broadcasterId) {
      fetchEditors();
    }
  }, [broadcasterId]);

  const addEditor = (newEditor) => {
    setEditors((prevEditors) => [...prevEditors, newEditor]);
  };

  const deleteEditor = (editorId) => {
    setEditors((prevEditors) =>
      prevEditors.filter((editor) => editor._id !== editorId)
    );
  };

  const editEditor = (updatedEditor) => {
    setEditors((prevEditors) =>
      prevEditors.map((editor) =>
        editor._id === updatedEditor._id ? updatedEditor : editor
      )
    );
  };

  return (
    <EditorsContext.Provider
      value={{
        editors,
        setEditors,
        loading,
        setLoading,
        error,
        setError,
        addEditor,
        deleteEditor,
        editEditor,
        setBroadcasterId,
        managerName,
        setManagerName,
        tier,
        setTier,
        reloadEditors,
        setReLoadEditors,
        managerLogo,
        setManagerLogo,
      }}
    >
      {children}
    </EditorsContext.Provider>
  );
};

export const useEditors = () => useContext(EditorsContext);
