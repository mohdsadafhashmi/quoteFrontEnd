import React from "react";
import { useState } from "react";

function Card() {
  const [input, setInput] = useState("");

  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "20px",
        width: "250px",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2>Hello, {input || "Anonymous"}.👋</h2>
      <p>Welcome to your profile.</p>

      <div
        style={{
          display: "flex",
          gap: "10px",
        }}
      >
        <label>Name:</label>
        <input
          value={input}
          type="text"
          placeholder="Enter name"
          onChange={(e) => setInput(e.target.value)}
        />
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
        }}
      >
        <label>Username:</label>
        <input value={(input) ? '@'+input : input }  type="text" placeholder="Enter Username" />
      </div>
      <button
        onClick={() => setInput("")}
        style={{
          marginTop: "10px",
          cursor: "pointer",
          backgroundColor: "blue",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "4px",
        }}
      >
        Clear
      </button>
    </div>
  );
}

export default Card;
