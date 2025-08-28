import React from "react";
import ReactDOM from "react-dom/client";
import "./style.css";

const heading = React.createElement(
  "h1",
  { id: "title", className: "container" },
  "Welcome to React"
);
const para = React.createElement("p", null, "Some para");
// const container = React.createElement(
//   "div",
//   { className: "container" },
//   heading,
//   para
// );
const isMyName = false;
const container = (
  <>
    <h1>{isMyName && <b>poo</b>}</h1>
    <b>Bold element</b>
  </>
);

const app = document.getElementById("app");
const root = ReactDOM.createRoot(app);
root.render(container);
