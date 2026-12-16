import React, { use } from "react";
import { useState } from "react";

function Signup() {
  const [userName, setUserName] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [matched, setMatched] = useState(true);
  const [inputValue, setInputValue] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    userName === "" || email === "" || password === ""
      ? alert("Please fill all the fields")
      : alert(`Success! Username: ${userName}, Email: ${email}`) &&
        setInputValue("");
  }
  function handleClear(e) {
    e.preventDefault();
    setUserName("");
    setemail("");
    setpassword("");
    setMatched(true);
    setInputValue("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <h2>Username</h2>
        <input
          onChange={(e) => {
            setUserName(e.target.value);
          }}
          type="text"
          placeholder="Enter username"
          value={userName}
        />
        <h2>Email</h2>
        <input
          input="email"
          type="text"
          placeholder="Enter email"
          onChange={(e) => {
            setemail(e.target.value);
          }}
          value={email}
        />
        <h2>Password</h2>
        <input
          input="password"
          placeholder="Enter password"
          onChange={(e) => {
            setpassword(e.target.value);
          }}
          value={password}
        />
        <h2>conform password </h2>

        <input
        defaultValue={password}
        value={inputValue}
          type="password"
          placeholder="Conform Password"
          onChange={(e) => {
            setInputValue(e.target.value);
            e.target.value === `${password}`
              ? setMatched(true)
              : setMatched(false);
          }}
          style={{
            backgroundColor: matched ? "green" : "red",
          }}
        />

        <button
          onClick={handleClear}
          style={{
            cursor: "pointer",
            color: "white",
            backgroundColor: "red",
            borderRadius: "1rem",
            padding: "0.5rem",
          }}
        >
          Clear
        </button>
      </div>
      <button
        type="submit"
        style={{
          cursor: "pointer",
          color: "white",
          backgroundColor: "blue",
          borderRadius: "1rem",
          padding: "0.5rem",
        }}
      >
        Submit
      </button>
    </form>
  );
}

export default Signup;
