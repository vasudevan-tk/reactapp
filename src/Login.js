import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Login() {

  const [data, setData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const login = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://192.168.10.47:5000/login",
        data
      );

      alert(res.data.message);

    } catch (err) {

      alert("Login Failed");

    }
  };

  return (

    <div style={{ textAlign: "center", marginTop: "100px" }}>

      <h1>Login Page</h1>

      <form onSubmit={login}>

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">Login</button>

      </form>

      <br />

      <Link to="/">Go Register</Link>

    </div>
  );
}

export default Login;
