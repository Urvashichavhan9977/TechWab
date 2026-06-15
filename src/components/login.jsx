import { useState } from "react";
import "../styles/login.css";
import loginImg from "../assets/login.png";


function Login() {

  const [showLanguage, setShowLanguage] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("Language");

  const languages = [
    "English",
    "Hindi",
    "Urdu",
    "Spanish",
    "French",
    "German",
  ];

  return (
    <div className="login-page">

      {/* LEFT SIDE */}
      <div className="login-left">

        {/* LOGO */}
        <div className="logo-box">
          <h1>TechWab</h1>
        </div>

        {/* IMAGE */}
        <img
          src={loginImg}
          alt="login"
          className="login-image"
        />

      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">

        {/* LANGUAGE */}
        <div className="language-wrapper">

          <div
            className="language-box"
            onClick={() => setShowLanguage(!showLanguage)}
          >
            🌐 {selectedLanguage}
            <span>{showLanguage ? "▲" : "▼"}</span>
          </div>

          {showLanguage && (
            <div className="language-dropdown">

              {languages.map((lang, index) => (
                <div
                  key={index}
                  className="language-item"
                  onClick={() => {
                    setSelectedLanguage(lang);
                    setShowLanguage(false);
                  }}
                >
                  {lang}
                </div>
              ))}

            </div>
          )}

        </div>

        {/* LOGIN BOX */}
        <div className="login-box">

          <h2>Sign In</h2>

          <p className="subtitle">
            Hi, Welcome to Tech Wab - WhatsApp & Automation.
          </p>

          {/* EMAIL */}
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
            />
          </div>

          {/* PASSWORD */}
          <div className="input-group">
            <label>Password</label>

            <div className="password-box">
              <input
                type="password"
                placeholder="Enter your password"
              />

              <span className="eye-icon">👁️</span>
            </div>
          </div>

          {/* OPTIONS */}
          <div className="options">

            <div className="remember">
              <input type="checkbox" />
              <span>Remember Me</span>
            </div>

            <a href="/">Forgot Password</a>

          </div>

          {/* BUTTON */}
          <button className="login-btn">
            Sign In
          </button>


        </div>

      </div>

    </div>
  );
}

export default Login;
