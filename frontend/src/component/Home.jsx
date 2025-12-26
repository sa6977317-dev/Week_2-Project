import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [userData, setUserData] = useState(null);

  useEffect(() => console.log(userData), [userData]);

  useEffect(() => {
    const verifyUser = async () => {
      let token = localStorage.getItem("tager");
      if (token) {
        let reqopt = {
          method: "GET",
          headers: { "Content-Type": "application/json", token },
        };

        try {
          // on verfication the data is fetced from the db of the user
          let result = await fetch(
            `${import.meta.env.VITE_BACKEND_URL}home`,
            reqopt
          );

          let data = await result.json();

          if (data === "User UnAuthorized") {
            navigate("/login");
          } else {
            setUserData(data.message);
          }
        } catch (error) {
          console.log(error);
        }
      } else {
        console.log("token not founded");
      }
    };

    verifyUser();
  }, []);

  return (
    <div className="app">
      {/* HEADER */}
      <header className="header">
        <div className="logo">
          <h1>
            Web <span>Growth</span>
          </h1>
        </div>

        <nav className="nav">
          <Link className="active" to="/">
            Home
          </Link>
          <Link to="/">About</Link>
          <Link to="/">Services</Link>
          {userData?.admin ? (
            <Link to={"/records"}>Records</Link>
          ) : (
            <Link to={"/myaccount"}>My Account</Link>
          )}
        </nav>

        {/* Sign In Button */}
        <Link to="/login">
          {userData !== null ? (
            <button className="signup-btn">
              Hello{" "}
              {userData?.name.slice(0, 1).toUpperCase() +
                userData?.name.slice(1, 6)}
              {userData?.name.length > 6 && "..."}
            </button>
          ) : (
            <button className="signup-btn">Log In</button>
          )}
        </Link>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <p className="tagline">BOOST YOUR WEBSITE TRAFFIC</p>

          <h1>
            WEB <span>GROWTH</span> <br />
            SMART ONLINE <br />
            GROWTH STRAGIES
          </h1>

          <p className="description">
            Grow your business with powerful Web skills that help your website
            rank higher and reach the right audience.
          </p>
        </div>

        <div className="image">
          <img src="image.png" alt="Web Growth" />
        </div>
      </section>

      {/* INFO */}
      <section className="info">
        <h1>Why Web Growth?</h1>

        <div className="info-cards">
          <div className="info-card">
            <h3>Accelerate Growth</h3>
            <p>
              Web Growth strategies increase your online reach, driving
              consistent traffic that fuels real business growth.
            </p>
          </div>

          <div className="info-card">
            <h3>Right Audience</h3>
            <p>
              Connect with users who are actively searching for solutions you
              offer, turning interest into engagement.
            </p>
          </div>

          <div className="info-card">
            <h3>Build Authority</h3>
            <p>
              Strengthen your digital presence and establish long-term trust
              through visibility and credibility.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div>
          <h3>
            Web <span>Growth</span>
          </h3>
          <p>Grow your business with powerful Web skills</p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <a>Home</a>
          <a>About</a>
          <a>Services</a>
          <a>Contact</a>
        </div>

        <div>
          <h4>Services</h4>
          <a>SEO Audit</a>
          <a>Keyword Research</a>
          <a>Content Strategy</a>
          <a>Analytics</a>
        </div>

        <div>
          <h4>Support</h4>
          <a>Help Center</a>
          <a>Privacy Policy</a>
          <a>Terms & Conditions</a>
        </div>
      </footer>
    </div>
  );
};

export default Home;
