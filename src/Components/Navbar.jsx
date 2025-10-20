import React, { use } from "react";
import { Link, NavLink } from "react-router";
import userImg from "../assets/user.png";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-toastify";
import { PiFigmaLogoThin } from "react-icons/pi";

const Navbar = () => {
  const { user, logOut } = use(AuthContext);
  // console.log(user);

  const handleLogOut = ()=>{
    logOut()
    .then(()=>{
      toast('Logged Out')
    })
    .catch(()=>{
      toast('There is a Problem')
    })
  }

  return (
    <div className="flex items-center justify-between my-10">
      <div className="">
        <span className="text-secondary font-semibold text-xl">{user && user.email}</span>{" "}
      </div>
      <div className="text-accent flex gap-5">
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/about"}>About</NavLink>
        <NavLink to={"/career"}>Career</NavLink>
        {
          user && <>
          <NavLink to={"/profile"}>Profile</NavLink>
        <NavLink to={"/editorial"}>Editorial</NavLink>
          </>
        }
      </div>
      <div className="flex items-center gap-4">
        <img className="h-8 w-8" src={userImg} alt="" />
        {user ? (
          <Link
          onClick={handleLogOut}
            to={"/auth/register"}
            className="text-white bg-secondary py-2 px-8"
          >
            Log Out
          </Link>
        ) : (
          <Link
            to={"/auth/login"}
            className="bg-primary flex items-center text-base-100 py-2 px-8"
          >
           
           Login
          </Link>
        )}
      </div>
    </div>
  );
};

export default Navbar;
