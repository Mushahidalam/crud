import { useState } from "react";
import Login from "./Login";
import Dashboard from "./Dashboard";
import "./App.css"

function App() {
  const [isLogin, setIsLogin] = useState(
    localStorage.getItem("login") === "true"
  );

  return (
    <>
      {isLogin ? (
        <Dashboard setIsLogin={setIsLogin} />
      ) : (
        <Login setIsLogin={setIsLogin} />
      )}
    </>
  );
}

export default App;
