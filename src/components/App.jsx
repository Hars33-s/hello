import React, { useState } from "react";

function App() {
  const [name, setname] = useState("Hello");
  const [headingText, setHeading] = useState();

  function Handlechange(event) {
    setname(event.target.value);
  }
  function handleClick(event) {
    setHeading(name);
    event.preventDefault();
  }

  return (
    <div className="container">
      <h1>Hello {headingText}</h1>
      <form onSubmit={Handlechange}>
        <input type="text" placeholder="What's your name?" />
        <button onClick={handleClick}>Submit</button>{" "}
      </form>
    </div>
  );
}

export default App;
