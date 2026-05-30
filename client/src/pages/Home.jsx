import React from "react";
import { useNavigate} from "react-router-dom";

function Home(){
   
    const navigate=useNavigate();

    return(
        <div className="container">
            
            <h1>Home Page 😍 </h1>
            <p>Welcome to our Task Manager App</p>


      <button onClick={() => navigate("/login")}>

        Login

      </button>

      <button onClick={() => navigate("/register")}>

        Register

      </button>
        </div>
    )
}

export default Home;