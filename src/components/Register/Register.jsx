import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../Firebase/firebase.init";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router";

const Register = () => {
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;
    const terms = e.target.terms.checked;
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    console.log(" Register Clicked", email, password, terms, name, photo);
    //Regular Expression
    const passwordPattern = /^.{6,}$/;
    const passUpperandLower = /^(?=.*[a-z])(?=.*[A-Z]).+$/;
    if (!passwordPattern.test(password)) {
      console.log("Password dont match");
      setError("password must be 6 character or longer");
      return;
    } else if (!passUpperandLower.test(password)) {
      setError("Password should atleast one upper and one lower case");
      return;
    }

    //rest error
    setError("");
    setSuccess(false);
    if (!terms) {
      setError("Please Accept our terms and condition");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log("click after register ", result.user);
        setSuccess(true);
        e.target.reset();
        const profile = {
          displayName: name,
          photoURL: photo,
        };
        updateProfile(result.user, profile)
          .then(() => {})
          .catch((error) => {
            console.log(error);
          });
        //send verification email
        sendEmailVerification(result.user)
          .then(() => {
            alert("Please login to your email and verify your email address");
          })
          .catch();
      })
      .catch((error) => {
        console.log("Error is : ", error.message);
        setError(error.message);
      });
  };

  const passwordToggleShow = (e) => {
    e.preventDefault();
    setShowPassword(!showPassword);
  };
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Register now!</h1>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <div className="card-body">
            <form onSubmit={handleRegister}>
              <fieldset className="fieldset">
                <label className="label">Name</label>
                <input
                  type="text"
                  name="name"
                  className="input"
                  placeholder="Name"
                />
                <label className="label">Your Photo</label>
                <input
                  type="text"
                  name="photo"
                  className="input"
                  placeholder="Photo Url"
                />

                {/* Email and Pass */}
                <label className="label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="input"
                  placeholder="Email"
                />
                <label className="label">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="input"
                    placeholder="Password"
                  />
                  <button
                    onClick={passwordToggleShow}
                    className="btn btn-xs absolute top-2 right-5"
                  >
                    {showPassword ? <FaEye /> : <FaEyeSlash />}
                  </button>
                </div>
                <label className="label">
                  <input type="checkbox" name="terms" className="checkbox" />
                  Accept Our Terms & Condition
                </label>
                <div>
                  <a className="link link-hover">Forgot password?</a>
                </div>
                <button className="btn btn-neutral mt-4">Register</button>
              </fieldset>
              {success && (
                <p className="text-green-600">Account Created Successfully</p>
              )}
              {error && <p className="text-red-600">{error}</p>}
            </form>
            <p>
              Already have an account ? Please
              <Link className="text-blue-400 underline" to="/login">
                {" "}
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
