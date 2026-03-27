import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){

  const [username,setUsername]=useState("");
  const [password,setPassword]=useState("");

  const navigate = useNavigate();

  const handleLogin = () => {

    if(username==="admin" && password==="1234"){
      navigate("/dashboard");
    }
    else{
      navigate("/error");
    }

  }

  return(
    <div className="login-container">

      <h2>Login Page</h2>

      <input
        type="text"
        placeholder="Enter Username"
        onChange={(e)=>setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>

    </div>
  )
}

export default Login;