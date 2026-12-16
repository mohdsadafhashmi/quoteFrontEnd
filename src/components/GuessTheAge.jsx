import React, { useState } from "react";

function GuessTheAge() {
  const [ourName, setOurName] = useState("xyz");
  const [gussedAge, setGussedAge] = useState("Not fetched!");
  async function getGuessedAge() {
    const UFData = await fetch(`https://api.genderize.io?name=${ourName}&apikey=25abcafaecf1e9964c6486120a3cc35f`);
    const CFData = await UFData.json();
    document.getElementById("output").innerHTML = CFData.gender;
  }
  return (
    <div className="aligner">
      <p>Guess the Gender</p>
      <p>What is the name?</p>
      <input
        type="text"
        placeholder="Enter the name here..."
        onChange={(e) => {
          setOurName(e.target.value);
        }}
      />
      <button onClick={getGuessedAge}>Search</button>
      <p >
        Expected gender of {ourName} is <span id="output">{gussedAge}</span>.
      </p>
    </div>
  );
}

export default GuessTheAge;
