import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Register() {

  const [data, setData] = useState({
    username: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const register = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://192.168.10.47:5000/register",
        data
      );

      alert(res.data.message);

    } catch (err) {

      alert("Register Failed");

    }
  };

  return (

    <div style={{ textAlign: "center", marginTop: "100px" }}>

      <h1>Register Page</h1>

      <form onSubmit={register}>

        <input
          type="text"
          name="username"
          placeholder="Username"
          onChange={handleChange}
        />

        <br /><br />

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

        <button type="submit">Register</button>

      </form>

      <br />

      <Link to="/login">Go Login</Link>

    </div>
  );
}

export default Register;
