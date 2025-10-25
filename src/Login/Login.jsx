import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import React, { useRef, useState } from "react";
import { Link } from "react-router";
import { auth } from "../firebase/firebase.init";

const Login = () => {
  const [error, setError] = useState("");
  const emailRef = useRef();

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    console.log(email, password);
    // set error
    setError("");
    signInWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result.user);
        if (!result.user.emailVerified) {
          alert("plaese verify your email address");
        }
      })
      .catch((error) => {
        console.log(error.message);
        setError(error.message);
      });
  };

  const handleForgatePassword = () => {
    const email = emailRef.current.value;
    console.log("forgate password", email);
    sendPasswordResetEmail(auth, email)
      .then(() => {
        alert("plaese check your email");
      })
      .catch();
  };
  return (
    <div className="card bg-base-100 w-full mt-10 mx-auto max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h3 className="text-5xl font-bold">Login now!</h3>
        <form onSubmit={handleLogin}>
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              ref={emailRef}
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
            <div onClick={handleForgatePassword}>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button className="btn btn-neutral mt-4">Login</button>
          </fieldset>
          {error && <p className="text-red-500">{error}</p>}
        </form>
        <p>
          Already have an account ? Please
          <Link to="/register" className="text-blue-400 underline">
            {" "}
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
