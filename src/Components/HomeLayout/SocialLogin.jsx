import React from "react";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const SocialLogin = () => {
  return (
    <div className="space-y-3">
      <h2 className="text-2xl font-bold">Login With</h2>
      <button className="btn btn-secondary btn-outline w-full font-semibold ">
        <FcGoogle size={25}/>
        Login With Google
        </button>
      <button className="btn btn-primary btn-outline w-full font-semibold ">
        <FaGithub size={25}/>
        Login With GitHub
        </button>
    </div>
  );
};

export default SocialLogin;
