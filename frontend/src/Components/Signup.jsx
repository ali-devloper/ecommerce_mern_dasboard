import React, { useEffect } from "react";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();


  useEffect(() => {
    const isAuthed = !!localStorage.getItem("user");
    if (isAuthed) {
      navigate("/");
    }
  }, []);
 const collectData = async () => {
  let response = await fetch("http://localhost:5000/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
    headers: { "Content-Type": "application/json" },
  });

  let result = await response.json();

  if (response.ok) {
    localStorage.setItem("user", JSON.stringify(result.result));
    localStorage.setItem("token", JSON.stringify(result.auth));
    navigate("/");
  } else {
    // Show validation errors from backend
    if (result.errors) {
      alert(result.errors.map(err => err.msg).join("\n"));
    } else {
      alert("Signup failed. Try again.");
    }
  }
};

  return (
    <div className="signup-wrapper">
      <h1 className="mb-5 mt-3">Singup</h1>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter Name"
      />

      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter Email"
      />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter Password"
      />

      <button
        type="button"
        onClick={collectData}
        className="btn btn-primary w-25 m-auto"
      >
        Sign Up
      </button>
    </div>
  );
}

export default Signup;
