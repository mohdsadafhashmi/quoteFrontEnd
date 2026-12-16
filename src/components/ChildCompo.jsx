import React from "react";

export default function ChildCompo({
  title = "NiceDad",
  message = "No message provided",
  balance = 0,
}) {
  return (
    <div>
      <h2>{title}</h2>
      <p>{message}</p>
      <h3>{balance}</h3>
    </div>
  );
}
