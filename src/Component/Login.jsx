import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(props) {
  const [credencial, setCredencial] = useState({ email: "", password: "" });
  let navigate = useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:5000/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: credencial.email,
          password: credencial.password,
        }),
      });
      let json = await res.json();
      if (json.success) {
        //save the token and redirect
        localStorage.setItem("token", json.athuntication);
        navigate("/");
        props.showAlert("Login Successfully", "success");
      } else {
        props.showAlert("Invalid credencail", "danger");
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleOnchange = (e) => {
    const value = e.target.value;
    setCredencial({ ...credencial, [e.target.name]: value });
  };
  return (
    <>
      <div className="container my-3">
        <h2 className="mb-4">Login to use iNotebook</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email address
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              required
              onChange={handleOnchange}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              required
              onChange={handleOnchange}
            />
          </div>
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </form>
      </div>
    </>
  );
}

export default Login;
