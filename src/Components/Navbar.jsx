import React from "react";
import { NavLink } from "react-router";
import user from '../assets/user.png'

const Navbar = () => {
  return (
    <div className="flex items-center justify-between my-10">
      <div className=""></div>
      <div className="text-accent flex gap-5">
        <NavLink to={"/"}>Home</NavLink>
        <NavLink to={"/about"}>About</NavLink>
        <NavLink to={"/career"}>Career</NavLink>
      </div>
      <div className="flex items-center gap-4">
        <img className="h-8 w-8" src={user} alt="" />
        <button className="bg-primary text-base-100 py-2 px-8">Login</button>
      </div>
    </div>
  );
};

export default Navbar;
