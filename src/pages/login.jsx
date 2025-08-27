

import { useState } from "react";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import "./login.css";

function AuthForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!isLogin && password !== confirmPw) {
      setError("Passwords do not match");
      return;
    }

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        console.log("Login successful!");
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        console.log("Account created!");
      }    
      setEmail("");
      setPassword("");
      setConfirmPw("");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>{isLogin ? "Login" : "Sign Up"}</h2>

        {error && <p className="error-msg">{error}</p>}

        <p>Email</p>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <p>Password</p>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {!isLogin && (
          <>
            <p>Confirm Password</p>
            <input
              type="password"
              placeholder="Confirm your password"
              value={confirmPw}
              onChange={(e) => setConfirmPw(e.target.value)}
              required
            />
          </>
        )}

        <div className="lower">
          <button type="submit">Submit</button>
            <div className="toggle-link" onClick={() => setIsLogin(!isLogin)}>
    {isLogin ? "Sign Up" : "Login"}
    </div>
        </div>
      </form>
    </div>
  );
}

export default AuthForm;


