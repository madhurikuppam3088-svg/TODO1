import React, { useState } from "react";

function AddTodo({ addTodo }) {

  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text) return;

    addTodo(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Enter task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button>Add</button>

    </form>
  );
}

export default AddTodo;