import React from "react";
import { useState, useEffect } from "react";

function Todo() {
  const [task, setTask] = useState(localStorage.getItem("task") || "");
  const [taskList, setTaskList] = useState(
    JSON.parse(localStorage.getItem("taskList")) || [],
  );
  const [comment, setComment] = useState(
    localStorage.getItem("comment") || "Default Comment",
  );
  const [CommentList, setCommentList] = useState(
    localStorage.getItem("CommentList") || "Default Comment",
  );
  const [vis, setVis] = useState(localStorage.getItem("vis") || null);
  const [visCom, setVisCom] = useState(localStorage.getItem("visCom") || null);
  useEffect(() => {
    document.getElementById("tab").innerHTML =
      taskList.length != 0 ? `Brain Tabs 🧠:` : "No tabs yet!";
  }, [taskList]);

  return (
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
          // localStorage.setItem("task", e.target.value);
        }}
        type="text"
        placeholder="Enter your task"
      />
      <div>
        <button
          onClick={() => {
            task ? setTaskList([...taskList, task]) : null;
            localStorage.setItem(
              "taskList",
              JSON.stringify([...taskList, task]),
            );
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
                localStorage.setItem("taskList", JSON.stringify([...taskList]));
                localStorage.setItem("setTask", "");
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
                localStorage.setItem("vis", index);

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
                localStorage.setItem("visCom", index);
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
                  localStorage.setItem("comment", e.target.value);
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

                  localStorage.setItem(
                    "CommentList",
                    JSON.stringify([
                      ...CommentList,
                      { key: index, comment: comment },
                    ]),
                  );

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
                  localStorage.setItem("vis", index);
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
  );
}

export default Todo;
