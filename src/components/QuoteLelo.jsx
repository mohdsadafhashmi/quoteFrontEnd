import React from "react";
import { useState, useEffect } from "react";

function QuoteLelo() {
  const [data, setData] = useState("Click to see quote here!");
  const [loading, setLoading] = useState(false);
  const [slow, setSlow] = useState(false);
  const [slowLoading, setSlowLoading] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    if (!loading) return;

    const timer = setTimeout(() => {
      setSlowLoading(true);
      document.getElementById("getButton").innerHTML = "Retry";
    }, 3000);

    return () => clearTimeout(timer);
  }, [loading]);

  useEffect(() => {
    if (clicked) {
      console.log("Message disappeared!");
    }
  }, [clicked]);

  async function quoteGetter() {
    const timer = setTimeout(() => {
      setSlow(true);
    }, 3000);

    try {
      document.getElementById("getButton").innerHTML = "Next Quote";
      setClicked(true);
      setLoading(true);
      const resp = await fetch("http://localhost:3000/");
      const serverData = await resp.json();
      await new Promise((resolve) => setTimeout(resolve, 500));
      setData(serverData[0].quote);
      setLoading(false);
    } finally {
      clearTimeout(timer);
      setSlow(false);
    }
  }

  return (
    <div>
      <h2>Quote Generator ⚡</h2>
      {!clicked && <p>Your next random quote is waiting...</p>}

      <p id="quote">{data}</p>
      {loading ? (
        <p>{slowLoading ? "Taking longer than expected..." : "Loading..."}</p>
      ) : (
        ""
      )}
      <button onClick={quoteGetter} id="getButton">
        Next Quote
      </button>
    </div>
  );
}

export default QuoteLelo;
