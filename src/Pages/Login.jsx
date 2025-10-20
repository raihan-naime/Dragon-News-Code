import React, { use } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();

  const { signInWithEmail, setUser } = use(AuthContext);

  const handleSignIn = (event) => {
    event.preventDefault();
    console.log("clicked login form");

    const email = event.target.email.value;
    const password = event.target.password.value;

    signInWithEmail(email, password)
      .then((result) => {
        setUser(result.user);
        toast("Successfully Login");
        event.target.reset();
        navigate("/");
      })
      .catch((error) => [toast(error.message)]);
  };

  return (
    <div className="flex justify-center items-center mt-25">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <h2 className="text-2xl font-semibold text-center my-5">
            Login your account
          </h2>
          <form onSubmit={handleSignIn}>
            <fieldset className="fieldset">
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                className="input"
                placeholder="Email"
              />
              <label className="label">Password</label>
              <input
                type="password"
                name="password"
                className="input"
                placeholder="Password"
              />
              <div>
                <a className="link link-hover">Forgot password?</a>
              </div>
              <button className="btn btn-neutral mt-4">Login</button>

              <p className="text-center text-black my-2">
                Don't Have An Account ?
                <Link
                  to={"/auth/register"}
                  className="text-secondary cursor-pointer"
                >
                  {" "}
                  Register
                </Link>
              </p>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
