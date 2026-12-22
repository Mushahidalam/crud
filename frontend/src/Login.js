import { useState } from "react";

function Login({ setIsLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    if (!email || !password) {
      alert("Email aur password dono bharo 😐");
      return;
    }

    localStorage.setItem("login", "true");
    setIsLogin(true);
  };

  return (
    <div className="login-box">
      <h2>Login First</h2>

      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={login}>Login</button>

      <p>Demo login – koi bhi email/password chalega</p>
    </div>
  );
}

export default Login;
