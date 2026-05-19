import React from "react";
import { assets } from "../assets/assets";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

function Navbar() {
  const { user, setshowLogin, logout, credit } = useContext(AppContext);

  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between py-4 px-4 sm:px-6 lg:px-8 ">
      <div>
        <Link to="/">
          <img src={assets.logo} alt="Logo" className="w-28 sm:w-32 lg:w-40" />
        </Link>
      </div>
      <div>
        {user ? (
          <div className="flex items-center gap-4 sm:gap-6">
            <button
              onClick={() => {
                navigate("/BuyCredits");
              }}
              className="flex items-center gap-2 bg-blue-100 px-2 sm:px-4 py-1.5 sm:py-3 rounded-full hover:scale-105 transition-all duration-700 "
            >
              <img src={assets.credit_star} alt="" />
              <p className="text-xs sm:text-sm font-medium text-grey-100">
                Credits left : {credit}
              </p>
            </button>
            <p className="text-grey-100 font-medium">Hi, {user.name}</p>
            <div className=" flex items-center cursor-pointer relative group">
              <img
                src={assets.profile_icon}
                alt=""
                className="w-10 h-10 rounded-full drop-shadow cursor-pointer"
              />
              <div className="absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-12">
                <ul className="list-none m-0 p-2 bg-white rounded-md border text-sm">
                  <li
                    className="py-1 px-2 cursor-pointer pr-10"
                    onClick={() => {
                      logout();
                    }}
                  >
                    Logout
                  </li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-4 sm:gap-4">
            <p
              className="cursor-pointer"
              onClick={() => {
                navigate("/BuyCredits");
              }}
            >
              Pricing
            </p>
            <button
              className="bg-zinc-600 text-white px-7 py-2 sm:px-10 text-sm rounded-full hover:bg-zinc-800"
              onClick={() => setshowLogin(true)}
            >
              Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
