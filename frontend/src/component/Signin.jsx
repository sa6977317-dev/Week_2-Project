import "./Login.css";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function SignUp() {
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const showError = (msg) => {
    setError(msg);
    setTimeout(() => {
      setError("");
    }, 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let data = new FormData(e.target);
    let formEntry = Object.fromEntries(data.entries());

    try {
      let reqOpt = {
        method: "POST",
        body: JSON.stringify(formEntry),
        headers: { "Content-Type": "application/json" },
      };
      let result = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}signup`,
        reqOpt
      );
      let response = await result.json();
      if (response.message === "Data Already Present") {
        showError("Data Already Present");
      } else {
        localStorage.setItem("tager", response.token);

        navigate("/");
        console.log(response.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="signin-page">
      <div className="signin-card">
        <h2>Create Account</h2>

        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input required type="text" placeholder="Name" name="name" />

          <input required type="email" placeholder="Email" name="email" />
          <input required type="text" placeholder="Password" name="password" />

          <input
            required
            type="text"
            placeholder="Confirm Password"
            name="cpassword"
          />

          <button type="submit">Sign Up</button>
        </form>
        <p>
          Already have an account? <Link to="/login">Log In</Link>
        </p>
      </div>
    </div>
  );
}

export default SignUp;
