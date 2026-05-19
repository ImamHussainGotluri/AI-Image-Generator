import { createContext, useState, useEffect } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [showLogin, setshowLogin] = useState(false);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [credit, setCredit] = useState(false);

  const navigate = useNavigate();

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const loadedCredits = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/user/credits", {
        headers: { token },
      });

      if (data.success) {
        setCredit(data.creditBalance);
        setUser(data.user);
      }
    } catch (error) {
      console.log("Error loading credits:", error);
      // Only show error if it's not a 401 on initial load
      if (error.response?.status !== 401) {
        toast.error(error.message);
      }
    }
  };

  const generateImage = async (prompt) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/image/generate-image",
        { prompt },
        { headers: { token } },
      );
      if (data.success) {
        // Update credits immediately from response
        setCredit(data.creditBalance);
        // Update user with new credit balance
        setUser((prev) => ({
          ...prev,
          creditBalance: data.creditBalance,
        }));
        return data.resultImage;
      } else {
        toast.error(data.message || "Error generating image");
        if (data.creditBalance <= 0) {
          toast.error("Not enough credits");
          navigate("/BuyCredits");
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
  };

  useEffect(() => {
    if (token) {
      loadedCredits();
    }
  }, [token]);

  const value = {
    user,
    setUser,
    showLogin,
    setshowLogin,
    backendUrl,
    token,
    setToken,
    credit,
    setCredit,
    loadedCredits,
    logout,
    generateImage,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
