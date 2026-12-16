import React from "react";
import { useState } from "react";

function PasswordStrengthChecker() {
  const [password, setPassword] = useState("");

  return (
    <div className="aligner">
      <h2>Password Strength Checker</h2>
      <p>Start typing to check the strength of your password live!</p>
      <p>Password</p>
      <input
        type="text"
        placeholder="Enter your Password"
        onChange={(e) => {
          setPassword(e.target.value);
        }}
      />

      <br />
      <h3>Strength Checklist: </h3>
      <div>
        <ul>
          <li id="valid" >
            {[...password].some(
              (char) => !/^[a-zA-Z0-9!@#$%^&*()_\-+=]+$/.test(char),
            )
              ? "Invalid Password!"
              : ""}
          </li>
          <li id="eightChar" className={password.length >= 8 ? "active" : "inactive"}>
           atleast 8 characters
          </li>
          <li
            id="num"
            className={
              [...password].some((char) => !isNaN(char) && char !== " ")
                ? "active"
                : "inactive"
            }
          >
            contains a number
          </li>
          <li
            id="upperChar"
            className={
              [...password].some((char) => char >= "A" && char <= "Z")
                ? "active"
                : "inactive"
            }
          >
            contains an uppercase character
          </li>
          <li
            id="specialChar"
            className={
              [...password].some((char) => !/[a-zA-Z0-9!`?><]/.test(char))
                ? "active"
                : "inactive"
            }
          >
            contains allowed special character
          </li>
        </ul>
      </div>
    </div>
  );
}

export default PasswordStrengthChecker;
