import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(event) {

    event.preventDefault();

    const response = await fetch("http://localhost:5000/register", {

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

    navigate("/dashboard");

  }

  return (

    <div className="container">

      <h1>Register Page</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br />
        <br />

        <button type="submit">

          Register

        </button>

      </form>

    </div>

  )

}

export default Register;