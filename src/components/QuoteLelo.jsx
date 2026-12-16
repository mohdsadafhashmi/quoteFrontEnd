import React from "react";
import { useState, useEffect } from "react";

function QuoteLelo() {
  const [data, setData] = useState("Click to see quote here!");
  const [loading, setLoading] = useState(false);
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

  }, [clicked]);

  async function quoteGetter() {
    try {
      document.getElementById("getButton").innerHTML = "Next Quote";
      setClicked(true);
      setLoading(true);
      const resp = await fetch("https://dummyjson.com/quotes/random");

      const serverData = await resp.json();
      await new Promise((resolve) => setTimeout(resolve, 500));
      setData(serverData.quote);
      setLoading(false);
      setSlowLoading(false);
    } finally {
      setLoading(false);
      setSlowLoading(false);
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
