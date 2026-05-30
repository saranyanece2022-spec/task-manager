import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(event) {

    event.preventDefault();

    const response = await fetch("http://localhost:5000/login", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        username,
        password
      })

    });

    const data = await response.text();

    console.log(data);

    if (data === "Login Successful") {

      navigate("/dashboard");

    } else {

      alert("Invalid Username or Password");

    }

  }

  return (

    <div className="container">

      <h1>Login Page</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br />
        <br />

        <button type="submit">

          Login

        </button>

      </form>

    </div>

  )

}

export default Login;