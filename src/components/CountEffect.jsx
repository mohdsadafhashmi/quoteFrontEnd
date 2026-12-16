import React, { useEffect } from "react";
import { useState } from "react";

function CountEffect() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.getElementById("Title").innerHTML = count
      ? ` You clicked ${count} times.`
      : ` You haven't clicked yet.`;
  }, [count]);

  return (
    <div className="counter-container">
      <p className="counter-label">Count: {count}</p>

      <div className="counter-buttons">
        <button
          onClick={() => {
            setCount((prev) => prev + 1);
          }}
        >
          +
        </button>

        <button
          onClick={() => {
            setCount((prev) => prev && prev - 1);
          }}
        >
          -
        </button>
      </div>

      <div style={{ display: "flex" }} className="title-container">
        {count ? <p>Browser tab title :</p> : <></>}
        <p id="Title"></p>
      </div>
    </div>
  );
}

export default CountEffect;