import { useContext, useEffect, useRef, useState } from "react";
import classes from "./Login.module.css";
import { authenticate } from "../../../services/apiAuthenticate";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../../context/AuthProvider";

function Login() {
  const { auth, setAuth } = useContext(AuthContext);

  const navigate = useNavigate();

  const userRef = useRef();
  const errorRef = useRef();

  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");

  const [errorMsg, setErrorMsg] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    userRef.current.focus();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const userBody = {
        email: email,
        password: pwd,
      };

      const response = await authenticate(userBody);

      setAuth({
        token: response.data.jwt,
        userId: response.data.userId,
      });
      setSuccess(true);
      setEmail("");
      setPwd("");
      navigate("/");
    } catch (error) {
      if (!error.response) {
        setErrorMsg("No Server Response");
      } else if (error.response.status === 403) {
        setErrorMsg(error.response.data);
      } else {
        setErrorMsg("Login Faild");
      }

      errorRef.current.focus();
    }
  };

  useEffect(() => {
    if (auth) {
      navigate("/");
    }
  }, [auth]);

  return (
    <>
      {success ? (
        <section>
          <h1>Your are logged in!</h1>
          <br />
          <Link to="/">Go to Home</Link>
        </section>
      ) : (
        <section>
          <p
            ref={errorRef}
            className={errorMsg ? classes.error_mes : "offscreen"}
          >
            {errorMsg}
          </p>
          <h1>Login</h1>
          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              ref={userRef}
              autoComplete="off"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
              required
            />

            <button type="submit" disabled={!email || !pwd}>
              Login
            </button>
          </form>
          <p>
            Need an Account?
            <br />
            <span className="line">
              <Link to="/signup">Sign Up</Link>
            </span>
          </p>
        </section>
      )}
    </>
  );
}

export default Login;
