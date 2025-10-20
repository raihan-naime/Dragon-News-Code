import React, { use } from "react";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { AuthContext } from "../../Context/AuthContext";
import { toast } from "react-toastify";

const SocialLogin = () => {
  const {signInWithGoogle} = use(AuthContext);

  const handleGoogleLogin = ()=>{
    signInWithGoogle()
    .then((result)=>{
      console.log(result.user);
      toast('Log In successful')
    })
    .catch(error =>{
      toast(error.message)
    })
  }
  
  return (
    <div className="space-y-3">
      <h2 className="text-2xl font-bold">Login With</h2>
      <button onClick={handleGoogleLogin} className="btn btn-secondary btn-outline w-full font-semibold ">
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
