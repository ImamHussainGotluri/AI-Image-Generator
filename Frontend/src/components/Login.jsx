import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function Login() {
  const [state, setState] = useState("Login"); // login or signup;
  const { setshowLogin, backendUrl, setToken, setUser, setCredit } =
    useContext(AppContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (state === "Login") {
        const url = backendUrl + "/api/user/login";
        console.log("Attempting login to:", url);
        const { data } = await axios.post(url, {
          email,
          password,
        });

        if (data.success) {
          localStorage.setItem("token", data.token);
          setshowLogin(false);
          setToken(data.token);
          setUser(data.user);
          setCredit(data.user.creditBalance);
        } else {
          toast.error(data.message);
        }
      } else {
        const url = backendUrl + "/api/user/register";
        console.log("Attempting register to:", url);
        const { data } = await axios.post(url, {
          name,
          email,
          password,
        });

        if (data.success) {
          localStorage.setItem("token", data.token);
          setshowLogin(false);
          setToken(data.token);
          setUser(data.user);
          setCredit(data.user.creditBalance);
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      console.error("Login/Register error:", error);
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      toast.error(errorMessage);
    }
  };

  return (
    <div className="fixed  top-0 left-0 right-0 bottom-0 z-10 backdrop-blur-sm bg-black/30 flex justify-center items-center">
      <motion.form
        onSubmit={handleSubmit}
        className="relative bg-white p-10 rounded-xl text-slate-500"
        initial={{ opacity: 0.2, y: 100 }}
        transition={{ duration: 1 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewInPort={{ once: true }}
      >
        <h1 className="text-center text-2xl text-neutral-700 font-medium">
          {state}
        </h1>
        <p className="text-sm">Welcome back! please sign in to your account.</p>

        {state !== "Login" && (
          <div className="border px-6 py-2 flex items-center gap-2 rounded-full mt-5">
            <img width={26} src={assets.profile_icon} alt="" />
            <input
              type="text"
              placeholder="Full Name"
              className="outline-none text-sm"
              required
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
          </div>
        )}

        <div className="border px-6 py-2 flex items-center gap-3 rounded-full mt-4">
          <img width={15} src={assets.email_icon} alt="" />
          <input
            type="email"
            placeholder="Email"
            className="outline-none text-sm"
            required
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
        </div>

        <div className="border px-6 py-2 flex items-center gap-3 rounded-full mt-4">
          <img width={15} src={assets.lock_icon} alt="" />
          <input
            type="password"
            placeholder="Password"
            className="outline-none text-sm"
            required
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
        </div>

        <p className="text-sm text-blue-600 my-4 cursor-pointer">
          Forgot Password?
        </p>
        <button className="bg-blue-600 w-full text-white py-2 rounded-full">
          {state === "Login" ? "Login" : "Create account"}
        </button>

        {state === "Login" ? (
          <p className="mt-5 text-center">
            Don't have an account?{" "}
            <span
              className="text-blue-600 cursor-pointer"
              onClick={() => setState("Sign Up")}
            >
              Sign up
            </span>
          </p>
        ) : (
          <p className="mt-3 text-center">
            Already have an account{" "}
            <span
              className="text-blue-600 cursor-pointer"
              onClick={() => setState("Login")}
            >
              Login
            </span>
          </p>
        )}

        <img
          src={assets.cross_icon}
          alt=""
          className="absolute top-5 right-5 cursor-pointer"
          onClick={() => setshowLogin(false)}
        />
      </motion.form>
    </div>
  );
}

export default Login;
