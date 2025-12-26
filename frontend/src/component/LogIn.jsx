import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function LogIn() {
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData(e.target);
    const formEntry = Object.fromEntries(data.entries());

    try {
      const reqOpt = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formEntry),
      };

      const result = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}login`,
        reqOpt
      );

      if (!result.ok) throw new Error("Network response was not ok");

      const response = await result.json();

      if (response.message === "User not found") {
        setError("User not found");
      } else if (response.message === "Invalid Credentials") {
        setError("Invalid Credentials");
      } else if (response.token) {
        localStorage.setItem("tager", response.token);
        console.log();
        navigate("/");
      } else {
        console.log(response.message);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="signin-page">
      <div className="signin-card">
        <h2>Log In</h2>

        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Email" name="email" />

          <input type="password" placeholder="Password" name="password" />

          <button type="submit">Log In</button>
        </form>
        <p>
          If you don't have an account <Link to="/signin">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export default LogIn;
