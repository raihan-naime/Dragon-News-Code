import React, { use } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-toastify";

const Register = () => {
  const navigate = useNavigate()

  const {registerWithEmail, setUser} = use(AuthContext);
  
  const handleRegister = (event) => {
    event.preventDefault();

    const email = event.target.email.value;
    const password = event.target.password.value;
    registerWithEmail(email, password)
    .then(result => {
      setUser(result.user);
      navigate('/')
      toast('✅ Your Account is Created')
    
    })
    .catch(error =>{
      toast('❌', error.message)
    })

    
  };

  return (
    <div className="flex justify-center items-center mt-25">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <h2 className="text-2xl font-semibold text-center my-5">
            Register Now!
          </h2>
          <form onSubmit={handleRegister}>
            <fieldset className="fieldset">
              {/* name */}
              <label className="label">Your Name</label>
              <input type="text" className="input" placeholder="Name" />
              {/* photo Url */}
              <label className="label">Photo URL</label>
              <input type="text" className="input" placeholder="Photo URL" />
              {/* email */}
              <label className="label">Email</label>
              <input type="email" name="email" className="input" placeholder="Email" />
              {/* password */}
              <label className="label">Password</label>
              <input type="password" name="password" className="input" placeholder="Password" />

              <button className="btn btn-neutral mt-4">Register</button>

              <p className="text-center text-black my-2">
                Already Have An Account ? Please
                <Link
                  to={"/auth/login"}
                  className="text-secondary cursor-pointer"
                >
                  {" "}
                  Login
                </Link>
              </p>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
