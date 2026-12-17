
import React from "react";
import { useState, useEffect } from "react";

function Todo() {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState([]);
  const [comment, setComment] = useState("Default Comment");
  const [CommentList, setCommentList] = useState("Default Comment");
  const [vis, setVis] = useState(null);
  const [visCom, setVisCom] = useState(null);
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   document.getElementById("tab").innerHTML =
  //     taskList.length != 0 ? `Brain Tabs 🧠:` : "No tabs yet!";
  // }, [taskList]);

  useEffect(() => {
  setTimeout(() => {
    setLoading(false);
  }, 10000);
}, []);

  return (  <>
    {loading ? (
    <div className="loading-screen">
    <video className="mobile-video" autoPlay  loop playsInline>
      <source src="loading-mobile.mp4" />
    </video>

    <video className="desktop-video" autoPlay loop playsInline>
      <source src="loading-desktop.mp4" />
    </video>
  </div>
    ) : (
           <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "2rem",
          }}
        >
          <img src="Title.png" className="adhd" />
          <input
            value={task}
            onChange={(e) => {
              setTask(e.target.value);
            }}
            type="text"
            placeholder="Enter your task"
          />
          <div>
            <button
              onClick={() => {
                task ? setTaskList([...taskList, task]) : null;
                setTask("");
                setVis(false);
                setVisCom(false);
              }}
              style={{
                backgroundColor: "ActiveText",
                cursor: "pointer",
                color: "white",
              }}
            >
              Add
            </button>
            <button
              onClick={() => {
                setTask("");
              }}
              style={{ backgroundColor: "GrayText", color: "white" }}
            >
              Clear
            </button>
          </div>
          <p id="tab" className="subtitle">
            {" "}
          </p>

          {taskList.map((item, index) => (
            <div
              style={{
                display: "flex",
                alignItems: "center",
              }}
            >
              <p className="subtitle">
                {" "}
                {index + 1}) <span id={index}>{item} </span>
              </p>
              <div style={{ display: "inline-flex" }}>
                <button
                  onClick={() => {
                    taskList.splice(index, 1);
                    setTaskList([...taskList]);
                  }}
                >
                  <img src="Kill.png" alt="Delete" />
                </button>
                <button
                  onClick={() => {
                    document.getElementById(index).classList.toggle("striked");
                  }}
                >
                  <img src="Thumb.png" alt="Done." />
                </button>
                <button
                  onClick={() => {
                    setVis(index);
                    setVisCom(false);

                    document
                      .getElementById(`${index}comment`)
                      .classList.toggle("visibility");
                  }}
                >
                  <img src="Comment.png" alt="Comment." />
                </button>
                <button
                  onClick={() => {
                    setCommentList([...CommentList, ""]);
                    setVis(false);
                    setVisCom(index);
                    document
                      .getElementById(`${index}addComment`)
                      .classList.toggle("visibility");
                  }}
                >
                  <img src="View.png" alt="View Comments" />
                </button>
              </div>

              {vis === index && (
                <div id={`${index}comment`} className="popup-card">
                  <h3>Add Comment {item}</h3>
                  <input
                    placeholder="comment..."
                    value={comment}
                    onChange={(e) => {
                      setComment(e.target.value);
                    }}
                  />
                  <button
                    onClick={() => {
                      document
                        .getElementById(`${index}comment`)
                        .classList.toggle("visibility");
                    }}
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setCommentList([
                        ...CommentList,
                        { key: index, comment: comment },
                      ]);

                      setComment("");
                    }}
                  >
                    Add
                  </button>
                  <button
                    onClick={() => {
                      setComment("");
                    }}
                  >
                    Clear
                  </button>
                </div>
              )}

              {visCom === index && (
                <div id={`${index}addComment`} className="popup-card">
                  <h3>Previous Comments on {item}</h3>
                  <p>
                    {CommentList.map((item) => {
                      return item.key === index ? item.comment : null;
                    })}
                  </p>

                  <button
                    onClick={() =>
                      document
                        .getElementById(`${index}addComment`)
                        .classList.toggle("visibility")
                    }
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setVis(index);
                      setVisCom(false);

                      document
                        .getElementById(`${index}comment`)
                        .classList.toggle("visibility");
                    }}
                  >
                    Add
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

  </>)
}

export default Todo;
