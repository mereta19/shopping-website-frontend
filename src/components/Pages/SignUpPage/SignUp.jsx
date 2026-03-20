import React, { useContext, useEffect, useRef, useState } from "react";
import classes from "./SignUp.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { createNewUser } from "../../../services/apiUser";
import {
  faCheck,
  faInfoCircle,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router-dom";
import AuthContext from "../../context/AuthProvider";

const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const PWD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%]).{8,24}$/;

function SignUp() {
  const userRef = useRef();
  const { auth } = useContext(AuthContext);
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const [email, setEmail] = useState("");
  const [isValidEmail, setIsValidEmail] = useState(false);
  const [isEmailFocused, setIsEmailFocused] = useState(false);

  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");

  const [pwd, setPwd] = useState("");
  const [isValidPwd, setIsValidPwd] = useState(false);
  const [isPwdFocused, setIsPwdFocused] = useState(false);

  const [matchPwd, setMatchPwd] = useState("");
  const [isValidMatch, setIsValidMatch] = useState(false);
  const [isMatchPwdFocused, setIsMatchPwdFocused] = useState(false);

  const [errorMsg, setErrorMsg] = useState("");

  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const value1 = EMAIL_REGEX.test(email);
    const value2 = PWD_REGEX.test(pwd);

    if (!value1 || !value2) {
      setErrorMsg("Invalid Entry");
      return;
    }

    try {
      const newUserBody = {
        firstName,
        lastName,
        email: email,
        phone,
        country,
        city,
        password: pwd,
      };

      const res = await createNewUser(newUserBody);

      setSuccess(true);
    } catch (error) {
      if (!error.response) {
        setErrorMsg("No Server Response");
      } else {
        setErrorMsg(error.response.data || "Sign up failed");
      }
    }
  };

  useEffect(() => {
    userRef.current.focus();
  }, []);

  useEffect(() => {
    const isEmailValid = EMAIL_REGEX.test(email);
    setIsValidEmail(isEmailValid);
  }, [email]);

  useEffect(() => {
    const isPwdValid = PWD_REGEX.test(pwd);
    setIsValidPwd(isPwdValid);
    setIsValidMatch(pwd === matchPwd);
  }, [pwd, matchPwd]);

  useEffect(() => {
    if (auth) {
      navigate("/");
    }
  }, [auth]);

  return (
    <>
      {success ? (
        <section>
          <h1>Success!</h1>
          <p>
            <Link to="/login">Login</Link>
          </p>
        </section>
      ) : (
        <section>
          <p className={errorMsg ? classes.error_mes : "offscreen"}>
            {errorMsg}
          </p>
          <h1>Sign up</h1>
          <form onSubmit={handleSubmit}>
            <label htmlFor="firstName">First Name:</label>
            <input
              type="text"
              id="firstName"
              autoComplete="off"
              ref={userRef}
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />

            <label htmlFor="lastName">Last Name:</label>
            <input
              type="text"
              id="lastName"
              autoComplete="off"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />

            <label htmlFor="email">
              Email:
              <FontAwesomeIcon
                icon={faCheck}
                className={isValidEmail ? classes.valid : classes.hide}
              />
              <FontAwesomeIcon
                icon={faTimes}
                className={
                  isValidEmail || !email ? classes.hide : classes.invalid
                }
              />
            </label>
            <input
              type="email"
              id="email"
              autoComplete="off"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setIsEmailFocused(true)}
              onBlur={() => setIsEmailFocused(false)}
              required
            />
            <p
              id="uinote"
              className={
                isEmailFocused && email && !isValidEmail
                  ? classes.instructions
                  : "offscreen"
              }
            >
              <FontAwesomeIcon icon={faInfoCircle} />
              Must be a valid email address.
              <br />
              Example: example@gmail.com
            </p>

            <label htmlFor="phone">Phone:</label>
            <input
              type="text"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />

            <label htmlFor="country">Country:</label>
            <input
              type="text"
              id="country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              required
            />

            <label htmlFor="city">City:</label>
            <input
              type="text"
              id="city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
            />

            <label htmlFor="password">
              Password:
              <FontAwesomeIcon
                icon={faCheck}
                className={isValidPwd ? classes.valid : classes.hide}
              />
              <FontAwesomeIcon
                icon={faTimes}
                className={isValidPwd || !pwd ? classes.hide : classes.invalid}
              />
            </label>
            <input
              type="password"
              id="password"
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
              onFocus={() => setIsPwdFocused(true)}
              onBlur={() => setIsPwdFocused(false)}
              required
            />
            <p
              id="pdwnote"
              className={
                isPwdFocused && pwd && !isValidPwd
                  ? classes.instructions
                  : "offscreen"
              }
            >
              <FontAwesomeIcon icon={faInfoCircle} />
              8 to 24 characters.
              <br />
              Must include uppercase and lowercase letters, a number and a
              special character.
              <br />
              Allowed special characters: <span>!</span>
              <span aria-label="at symbol">@</span> <span>#</span>
              <span>$</span> <span>%</span>
            </p>

            <label htmlFor="confirm_pwd">
              Confirm Password:
              <FontAwesomeIcon
                icon={faCheck}
                className={
                  isValidMatch && matchPwd ? classes.valid : classes.hide
                }
              />
              <FontAwesomeIcon
                icon={faTimes}
                className={
                  isValidMatch || !matchPwd ? classes.hide : classes.invalid
                }
              />
            </label>
            <input
              type="password"
              id="confirm_pwd"
              value={matchPwd}
              onChange={(e) => setMatchPwd(e.target.value)}
              onFocus={() => setIsMatchPwdFocused(true)}
              onBlur={() => setIsMatchPwdFocused(false)}
              required
            />
            <p
              id="confirmnote"
              className={
                isMatchPwdFocused && matchPwd && !isValidMatch
                  ? classes.instructions
                  : "offscreen"
              }
            >
              <FontAwesomeIcon icon={faInfoCircle} />
              Must match the first password input field.
            </p>
            <button
              disabled={
                !isValidEmail || !isValidPwd || !isValidMatch ? true : false
              }
            >
              Sign Up
            </button>
          </form>
          <p>
            Already registered? <br />
            <Link to="/login">Sign in</Link>
          </p>
        </section>
      )}
    </>
  );
}

export default SignUp;
