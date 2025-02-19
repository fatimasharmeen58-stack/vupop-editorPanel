import { useState, useEffect } from "react";
import axios from "../../axios";
import { Outlet, useParams, useLocation, useNavigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import MenuBar from "./components/MenuBar";
import Loader from "../../loader/loader";

const EditorLayout = () => {
  const { id } = useParams();
  const [isValidUrl, setIsValidUrl] = useState(null);
  const [area, setArea] = useState(false);
  const [proximity, setProximity] = useState(2);
  const [username, setUserName] = useState(false);
  const [mention, setMention] = useState(false);
  const [tags, setTags] = useState(false);
  const [timeRange, setTimeRange] = useState({
    date: ["", ""],
    time: ["", ""],
  });
  const [faceCam, setFaceCam] = useState(false);
  const [rating, setRating] = useState(0);
  const [secretKey, setSecretKey] = useState("");
  const [decryptedId, setDecryptedId] = useState("");
  const [ciphertext, setCiphertext] = useState("");
  const [iv, setIv] = useState("");
  const [tag, setTag] = useState("");
  const [loading, setLoading] = useState(true);
  const [loader, setLoader] = useState(false);
  const [vidLoading, setVidLoading] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const getKey = async () => {
      const textData = {
        text: id,
      };
      setLoading(true);
      await axios
        .put(`/user/getKey/`, textData)
        .then((res) => {
          if (res.data) {
            // console.log("Secret key response:", res.data);
            setSecretKey(res?.data?.data?.key);
            setIv(res?.data?.data?.iv);
            setTag(res?.data?.data?.tag);
            setCiphertext(res?.data?.data?.encryptedText);
          }
        })
        .catch((err) => {
          setLoader(true);
        })
        .finally(() => {
          setLoading(false);
        });
    };

    getKey();
  }, [id]);

  // console.log(secretKey);

  useEffect(() => {
    const decryptText = async () => {
      if (secretKey && iv && tag && ciphertext) {
        try {
          const keyArray = Uint8Array.from(atob(secretKey), (c) =>
            c.charCodeAt(0)
          );

          const key = await window.crypto.subtle.importKey(
            "raw",
            keyArray,
            { name: "AES-GCM" },
            false,
            ["decrypt"]
          );

          const ivArray = Uint8Array.from(
            iv.match(/.{1,2}/g).map((byte) => parseInt(byte, 16))
          );
          const encryptedData = Uint8Array.from(
            (ciphertext + tag)
              .match(/.{1,2}/g)
              .map((byte) => parseInt(byte, 16))
          );

          const decrypted = await window.crypto.subtle.decrypt(
            {
              name: "AES-GCM",
              iv: ivArray,
              tagLength: 128,
            },
            key,
            encryptedData
          );
          const decryptedText = new TextDecoder().decode(decrypted);
          setDecryptedId(decryptedText);
          localStorage.setItem("editorId", decryptedText);
          // console.log("Decrypted id:", decryptedText);
        } catch (error) {
          console.error("Error decrypting id:", error);
        }
      }
    };

    decryptText();
  }, [secretKey, iv, tag, ciphertext]);

  useEffect(() => {
    const checkUrl = async () => {
      setLoading(true);

      await axios
        .get(`/user/checkLink/` + decryptedId)
        .then((res) => {
          if (res.data) {
            setIsValidUrl(true);
            setLoader(false);
          } else {
            setIsValidUrl(false);
            setLoader(true);
          }
        })
        .catch((err) => {
          setIsValidUrl(false);
          setLoader(true);
          // setLoader(false)
          //   setError(err.response.data.data.error);
        })
        .finally(() => {
          setLoading(false);
        });
    };
    if (decryptedId) {
      checkUrl();
    }
  }, [decryptedId]);

  useEffect(() => {
    // Check if the current path is not exactly "/editor/:id"
    console.log("location", location.pathname)
    if (location.pathname != `/editor/${id}`) {
      navigate(`/editor/${id}`); // Redirect to "/editor/:id"
    }
  }, [location.pathname, id, navigate]);

  return (
    <>
      {loading ? (
        <div className=" min-h-screen p-4 py-60">
          <Loader />
        </div>
      ) : (
        isValidUrl && (
          <div className="min-h-screen">
            <Navbar />
            <MenuBar
              area={area}
              setArea={setArea}
              setFaceCam={setFaceCam}
              setMention={setMention}
              setName={setUserName}
              setTags={setTags}
              setTimeRange={setTimeRange}
              setProximity={setProximity}
              setRating={setRating}
              vidLoading={vidLoading}
            />

            <div className="text-white pb-10 pt-7">
              <Outlet
                context={[
                  area,
                  username,
                  mention,
                  tags,
                  timeRange,
                  faceCam,
                  proximity,
                  rating,
                  vidLoading,
                  setVidLoading,
                ]}
              />
            </div>
          </div>
        )
      )}
      {loader && (
        <div className="flex items-center justify-center min-h-screen bg-black">
          <p className="text-red-500 text-xl">Link is wrong or expired</p>
        </div>
      )}
    </>
  );
};

export default EditorLayout;
