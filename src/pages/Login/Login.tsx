import React, { type FunctionComponent, useState } from "react";
import "./Login.scss";
import { NavLink } from "react-router-dom";
import { Input } from "../../components/Input/Input";
import { Button } from "../../components/Button/Button";
import { Checked } from "../../components/Checked/Checked";
import { useNavigate } from "react-router-dom";
import axios from "axios";

interface LoginProps {
  onClick?: () => void;
}
export const Login: FunctionComponent<LoginProps> = ({ onClick }) => {
  const navigate = useNavigate();

  const [error, setError] = useState<string | null>(null);

  let initialData = { username: "", password: "" };

  const [dataLogin, setDataLogin] = useState(initialData);
  const [token, setToken] = useState("");

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDataLogin({ ...dataLogin, [event.target.name]: event.target.value });
  };
  const handleClick = async () => {
    console.log("datalogin", dataLogin);
    localStorage.setItem(
      "token",
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImFkbWluIiwiaWQiOjEsImV4cCI6MTcwMDAwMDAwMH0.N2XEh8yGJrK5fHtCzY5J2b4C1G8PvScpU2TTsA7U6eA"
    );
    navigate("/");
    // try {
    //   const response = await axios.post(
    //     "https://example.com/api/login",
    //     dataLogin,
    //     {
    //       headers: {
    //         "Content-Type": "application/json",
    //       },
    //     }
    //   );
    //   console.log("Login successful:", response.data);
    //  setToken()
    //   navigate("/");
    // } catch (err: any) {
    //   console.error("Login error:", err.response?.data || err.message);
    //   setError(err.response?.data?.message || "Login failed");
    // }
  };
  return (
    <div className="login">
      <header className="header">
        <h3>Log In</h3>
        <span>Become a part of our community!</span>
      </header>
      <div className="Form">
        <Input
          label="Username"
          type="text"
          name="username"
          onChange={handleChange}
          value={dataLogin.username}
        />
        <Input
          label="Password"
          type="password"
          name="password"
          onChange={handleChange}
          value={dataLogin.password}
        />
        <Checked type="checkbox" label="Remember me" />
        <Button label="LOGIN" className="sizeBtn" onClick={handleClick} />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <div className="fogetPass">
          <NavLink to={""} className="forgetLink" onClick={onClick}>
            Forgot your password? Get help
          </NavLink>
        </div>
      </div>
    </div>
  );
};
